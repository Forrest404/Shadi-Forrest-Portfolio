// Starts the live ELO trainer, drives a little and screenshots it: node scripts/cap-elo.mjs <out.png>
import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new',
  args: ['--hide-scrollbars', '--use-angle=metal', '--ignore-gpu-blocklist'],
});
const page = await browser.newPage();
await page.setViewport({ width: 1280, height: 720 });
await page.goto('https://elo-kitchen-trainer.vercel.app', { waitUntil: 'networkidle2', timeout: 60000 });
await new Promise((r) => setTimeout(r, 6000));
await page.mouse.click(640, 371);
await new Promise((r) => setTimeout(r, 2500));
await page.keyboard.down('KeyW'); await new Promise((r) => setTimeout(r, 1500)); await page.keyboard.up('KeyW');
await page.keyboard.press('KeyC');
await new Promise((r) => setTimeout(r, 2000));
await page.screenshot({ path: process.argv[2] });
await browser.close();
