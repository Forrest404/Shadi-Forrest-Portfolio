// Captures raw screenshots for the Tech page: node scripts/cap-new.mjs <name> <url> <outdir> [waitMs] [w] [h]
import puppeteer from 'puppeteer-core';
const [name, url, out, wait = '6000', w = '1200', h = '1200'] = process.argv.slice(2);
const browser = await puppeteer.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: 'new',
  args: ['--hide-scrollbars', '--use-angle=metal', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
});
const page = await browser.newPage();
await page.setViewport({ width: +w, height: +h, deviceScaleFactor: 1 });
page.on('console', (m) => { if (m.type() === 'error') console.log('console:', m.text().slice(0, 120)); });
await page.goto(url, { waitUntil: 'networkidle2', timeout: 60000 }).catch((e) => console.log('goto', e.message));
await new Promise((r) => setTimeout(r, +wait));
await page.screenshot({ path: `${out}/${name}.png` });
await browser.close();
