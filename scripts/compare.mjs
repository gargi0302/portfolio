// Visual comparison: reference.html (#hash views) vs the React app (real routes).
// Needs the app running: `npm run build && npm run preview` (port 4173).
// Writes compare/<view>-<width>-<theme>.png (prototype | React | diff) and compare/index.html.
//
//   node scripts/compare.mjs                 all views
//   node scripts/compare.mjs home luma       only some views
import { chromium } from 'playwright';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const out = path.join(root, 'compare');
const REF = pathToFileURL(path.join(root, 'reference.html')).href;
const APP = process.env.BASE ?? 'http://localhost:4173';

const VIEWS = [
  ['home', '/'],
  ['work', '/projects'],
  ['luma', '/projects/luma'],
  ['minuteflow', '/projects/minuteflow'],
  ['bioscan', '/projects/bioscan'],
  ['mediqueue', '/projects/mediqueue'],
  ['nutritrack', '/projects/nutritrack'],
  ['attribiq', '/projects/attribiq'],
  ['experience', '/experience'],
  ['about', '/about'],
  ['education', '/education'],
  ['contact', '/contact'],
];
const SIZES = [
  { width: 1280, height: 860 },
  { width: 720, height: 900 },
  { width: 390, height: 844 },
];
const THEMES = ['light', 'dark'];

const only = process.argv.slice(2);
const views = only.length ? VIEWS.filter(([v]) => only.includes(v)) : VIEWS;
mkdirSync(out, { recursive: true });

async function shoot(page, url) {
  await page.goto(url);
  await page.waitForLoadState('networkidle');
  await page.waitForSelector('.view:not([hidden])');
  // The React app shows a loading screen first; wait until it has gone.
  await page.waitForSelector('#loader', { state: 'detached' });
  await page.evaluate(() => document.fonts.ready);
  // Let the tag placement (rAF / ResizeObserver) settle.
  await page.waitForTimeout(150);
  return PNG.sync.read(await page.screenshot({ fullPage: true, animations: 'disabled', caret: 'hide' }));
}

/** Copy img into a canvas of size w x h (transparent padding). */
function pad(img, w, h) {
  const p = new PNG({ width: w, height: h });
  PNG.bitblt(img, p, 0, 0, img.width, img.height, 0, 0);
  return p;
}

function sideBySide(imgs, gap = 16) {
  const w = imgs.reduce((s, i) => s + i.width, 0) + gap * (imgs.length - 1);
  const h = Math.max(...imgs.map((i) => i.height));
  const c = new PNG({ width: w, height: h });
  c.data.fill(255);
  let x = 0;
  for (const i of imgs) {
    PNG.bitblt(i, c, 0, 0, i.width, i.height, x, 0);
    x += i.width + gap;
  }
  return c;
}

const browser = await chromium.launch();
const rows = [];
for (const size of SIZES) {
  for (const theme of THEMES) {
    const ctx = await browser.newContext({ viewport: size, deviceScaleFactor: 1, colorScheme: theme });
    const page = await ctx.newPage();
    for (const [hash, route] of views) {
      const ref = await shoot(page, `${REF}#${hash}`);
      const app = await shoot(page, APP + route);
      const w = Math.max(ref.width, app.width);
      const h = Math.max(ref.height, app.height);
      const a = pad(ref, w, h);
      const b = pad(app, w, h);
      const diff = new PNG({ width: w, height: h });
      const n = pixelmatch(a.data, b.data, diff.data, w, h, { threshold: 0.1 });
      const name = `${hash}-${size.width}-${theme}`;
      writeFileSync(path.join(out, `${name}.png`), PNG.sync.write(sideBySide([a, b, diff])));
      const pct = (100 * n) / (w * h);
      rows.push({ name, pct, refH: ref.height, appH: app.height });
      console.log(
        `${name.padEnd(28)} ${pct.toFixed(3).padStart(7)}% differ  height ${ref.height} vs ${app.height}`,
      );
    }
    await ctx.close();
  }
}
await browser.close();

const html = `<!doctype html><meta charset="utf-8"><title>Prototype vs React</title>
<style>body{font:14px system-ui;margin:20px;background:#eee}h2{font-size:15px;margin:28px 0 6px}img{max-width:100%;border:1px solid #999;background:#fff}</style>
<h1>Prototype (left) · React (middle) · diff (right)</h1>
${rows
  .map(
    (r) =>
      `<h2>${r.name} — ${r.pct.toFixed(3)}% pixels differ · page height ${r.refH} vs ${r.appH}</h2><img src="${r.name}.png" loading="lazy">`,
  )
  .join('\n')}`;
writeFileSync(path.join(out, 'index.html'), html);
console.log(`\nReport: ${path.join(out, 'index.html')}`);
