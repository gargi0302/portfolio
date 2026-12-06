// Fails if any route scrolls sideways or has an element sticking out past the viewport.
import { chromium } from 'playwright';

const BASE = process.env.BASE ?? 'http://localhost:4173';
const ROUTES = [
  '/',
  '/projects',
  '/projects/luma',
  '/projects/minuteflow',
  '/projects/bioscan',
  '/projects/mediqueue',
  '/projects/nutritrack',
  '/projects/attribiq',
  '/experience',
  '/about',
  '/education',
  '/contact',
];
const browser = await chromium.launch();
let bad = 0;
for (const width of [360, 720]) {
  for (const colorScheme of ['light', 'dark']) {
    const page = await browser.newPage({ viewport: { width, height: 800 }, colorScheme });
    for (const r of ROUTES) {
      await page.goto(BASE + r);
      await page.waitForSelector('.view');
      await page.evaluate(() => document.fonts.ready);
      const res = await page.evaluate(() => {
        const vw = document.documentElement.clientWidth;
        const wide = [...document.querySelectorAll('body *')]
          .filter((el) => {
            const b = el.getBoundingClientRect();
            if (!b.width || b.right <= vw + 0.5) return false;
            // Content inside a horizontally scrollable box is fine.
            for (let p = el.parentElement; p; p = p.parentElement) {
              const o = getComputedStyle(p).overflowX;
              if (
                (o === 'auto' || o === 'scroll' || o === 'hidden') &&
                p.getBoundingClientRect().right <= vw + 0.5
              )
                return false;
            }
            return true;
          })
          .map((el) => `${el.tagName.toLowerCase()}.${el.className?.baseVal ?? el.className}`);
        return { scroll: document.documentElement.scrollWidth - vw, wide: wide.slice(0, 5) };
      });
      const ok = res.scroll <= 0 && res.wide.length === 0;
      if (!ok) bad++;
      console.log(
        `${ok ? 'ok  ' : 'FAIL'} ${width} ${colorScheme.padEnd(5)} ${r}${ok ? '' : ' ' + JSON.stringify(res)}`,
      );
    }
    await page.close();
  }
}
await browser.close();
process.exit(bad ? 1 : 0);
