// Lighthouse (mobile) on the running preview. Prints the three category scores and key metrics.
// node scripts/lh.mjs [url] [runs]
// CPU=1 node scripts/lh.mjs ...  sets the CPU slowdown (default 4). Lighthouse advises lowering it on slow machines
// (check environment.benchmarkIndex in the report: under ~800, use 1).
import { execFileSync } from 'node:child_process';
import { readFileSync, mkdirSync } from 'node:fs';

const url = process.argv[2] ?? 'http://localhost:4173/';
const runs = Number(process.argv[3] ?? 1);
const chrome = process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
mkdirSync('compare/lh', { recursive: true });
for (let i = 0; i < runs; i++) {
  const out = `compare/lh/run${i}`;
  execFileSync(
    'npx',
    [
      '-y',
      'lighthouse@latest',
      url,
      '--quiet',
      '--chrome-flags=--headless=new',
      '--only-categories=performance,accessibility,best-practices',
      `--throttling.cpuSlowdownMultiplier=${process.env.CPU ?? 4}`,
      '--output=json',
      '--output=html',
      `--output-path=${out}`,
    ],
    { stdio: 'inherit', shell: true, env: { ...process.env, CHROME_PATH: chrome } },
  );
  const r = JSON.parse(readFileSync(`${out}.report.json`, 'utf8'));
  const s = Object.values(r.categories)
    .map((c) => `${c.id} ${Math.round(c.score * 100)}`)
    .join(' | ');
  const m = [
    'first-contentful-paint',
    'largest-contentful-paint',
    'total-blocking-time',
    'cumulative-layout-shift',
  ]
    .map(
      (id) =>
        `${id
          .split('-')
          .map((w) => w[0])
          .join('')
          .toUpperCase()} ${r.audits[id].displayValue}`,
    )
    .join(' ');
  console.log(`run ${i + 1}: ${s} || ${m} || benchmarkIndex ${Math.round(r.environment.benchmarkIndex)}`);
}
