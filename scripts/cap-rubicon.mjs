// Screenshots the LOCAL Rubicon dev site (seeded fictional members only): node scripts/cap-rubicon.mjs <outdir>
import puppeteer from 'puppeteer-core';
const out = process.argv[2];
const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new' });
const p = await b.newPage(); await p.setViewport({ width: 1280, height: 900 });
await p.goto('http://localhost:3000', { waitUntil: 'networkidle2' });
await p.type('input[name=email]', 'eleanor@rubicon.test');
await p.type('input[name=password]', 'rubicon-local-1'); // seeded local test account
await Promise.all([p.waitForNavigation({ waitUntil: 'networkidle2' }).catch(() => {}), p.keyboard.press('Enter')]);
console.log(p.url());
await p.screenshot({ path: `${out}/rub-home.png` });
await p.goto('http://localhost:3000/profile', { waitUntil: 'networkidle2' });
console.log(p.url());
await p.screenshot({ path: `${out}/rub-profile.png` });
await b.close();
