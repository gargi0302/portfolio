// Behaviour smoke test of the room against the running preview (port 4173).
import { chromium } from 'playwright';

const BASE = process.env.BASE ?? 'http://localhost:4173';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 860 } });
const errors = [];
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
page.on('pageerror', (e) => errors.push(String(e)));
const log = (...a) => console.log(...a);
const hint = () => page.locator('.room .sr-only').innerText();
const avatar = () => page.locator('.av').getAttribute('transform');

await page.goto(BASE + '/');
await page.waitForLoadState('networkidle');
log('title:', await page.title());
// Each tag must sit centred over its hotspot.
const offsets = await page.evaluate(() => {
  const hs = [...document.querySelectorAll('.hs')];
  return [...document.querySelectorAll('.tag')].map((t, i) => {
    const st = t.parentElement.getBoundingClientRect();
    const c = hs[i].getBoundingClientRect();
    return Math.round(Math.abs(parseFloat(t.style.left) - (c.left + c.width / 2 - st.left)));
  });
});
log('tag offset from hotspot (px, expect 0):', offsets);
log('avatar start:', await avatar(), '| hint:', await hint());

// Walk right with D for ~500ms
await page.keyboard.down('d');
await page.waitForTimeout(500);
log('walking class:', await page.locator('.av').getAttribute('class'));
await page.keyboard.up('d');
await page.waitForTimeout(100);
log('after D:', await avatar(), '| hint:', await hint());
log(
  'near objects:',
  await page.locator('.obj.near').count(),
  '| tag on:',
  await page.locator('.tag.on').allInnerTexts(),
  '| links left on panel (expect 0):',
  await page.locator('.panel a').count(),
);

// E opens
await page.keyboard.press('e');
await page.waitForURL(/experience|about|education|projects|contact/, { timeout: 3000 }).catch(() => {});
await page
  .waitForFunction(() => document.title.startsWith('Experience'), null, { timeout: 2000 })
  .catch(() => {});
log('after E url:', page.url(), '| title:', await page.title());

// Back to room: avatar persists
await page.goBack();
await page.waitForSelector('.av');
log('back, avatar persisted:', await avatar());

// Click a book: walks then navigates
await page.locator('.bookhit[aria-label="MinuteFlow"]').dispatchEvent('click');
const t0 = Date.now();
await page.waitForURL('**/projects/minuteflow', { timeout: 4000 });
log('book click ->', page.url(), 'after', Date.now() - t0, 'ms');
await page.waitForSelector('.cover h1');
log(
  'dock active:',
  await page.locator('.dock a.on').innerText(),
  '| aria-current:',
  await page.locator('.dock a[aria-current=page]').count(),
);

// Pager wrap
await page.goto(BASE + '/projects/attribiq');
log(
  'attribiq pager next:',
  await page.locator('.pager a').last().innerText(),
  '->',
  await page.locator('.pager a').last().getAttribute('href'),
);
await page.goto(BASE + '/nope');
await page.waitForFunction(() => location.pathname === '/', null, { timeout: 3000 });
log('unknown route ->', page.url());
await page.goto(BASE + '/projects/zzz');
await page.waitForFunction(() => location.pathname === '/', null, { timeout: 3000 });
log('unknown slug ->', page.url());

// Panel button: walk then navigate
await page.locator('.tag').filter({ hasText: 'Contact' }).click();
await page.waitForURL('**/contact', { timeout: 4000 });
await page.waitForSelector('.ct h1');
log(
  'tag contact ->',
  page.url(),
  '| title:',
  await page.title(),
  '| dock on:',
  await page.locator('.dock a.on').count(),
);

// Copy button (clipboard refused in headless without permission -> fallback text)
await page.locator('.cp').first().click();
log('copy text:', await page.locator('.cp').first().innerText());
await page.waitForTimeout(1700);
log('copy reset:', await page.locator('.cp').first().innerText());

// Reduced motion: navigates immediately
const rm = await browser.newPage({ viewport: { width: 1280, height: 860 }, reducedMotion: 'reduce' });
await rm.goto(BASE + '/');
await rm.locator('.tag').filter({ hasText: 'Projects' }).click();
await rm.waitForURL('**/projects', { timeout: 1000 });
log('reduced motion tag ->', rm.url());
log(
  'ring animation (reduced):',
  await rm.goto(BASE + '/').then(() =>
    rm
      .locator('.hs .ring')
      .first()
      .evaluate((e) => getComputedStyle(e).animationName),
  ),
);

// Keyboard on objects
await page.goto(BASE + '/');
await page.locator('.obj').first().focus();
await page.keyboard.press('Enter');
await page.waitForURL('**/contact', { timeout: 4000 });
log('Enter on door ->', page.url());

log('errors:', errors);
await browser.close();
