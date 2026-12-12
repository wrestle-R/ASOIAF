import { readFile } from "node:fs/promises";
import { chromium } from "playwright";

const publicDir = new URL("../public/", import.meta.url);
const mark = await readFile(new URL("brand-mark.svg", publicDir), "utf8");
const fontDir = new URL("../node_modules/", import.meta.url);
const [displayFont, typeFont, bodyFont] = await Promise.all([
  readFile(new URL("@fontsource-variable/newsreader/files/newsreader-latin-wght-normal.woff2", fontDir)),
  readFile(new URL("@fontsource/special-elite/files/special-elite-latin-400-normal.woff2", fontDir)),
  readFile(new URL("@fontsource-variable/geist/files/geist-latin-wght-normal.woff2", fontDir)),
]);
const browser = await chromium.launch({ headless: true });

try {
  const page = await browser.newPage();
  for (const [name, size] of [
    ["favicon.png", 48],
    ["apple-touch-icon.png", 180],
    ["icon-192.png", 192],
    ["icon-512.png", 512],
  ]) {
    await page.setViewportSize({ width: size, height: size });
    await page.setContent(`<style>html,body{margin:0;background:${size === 48 ? "transparent" : "#101012"}}svg{display:block;width:100vw;height:100vh}</style>${mark}`);
    await page.screenshot({ path: new URL(name, publicDir).pathname, omitBackground: true });
  }

  await page.setViewportSize({ width: 1200, height: 630 });
  const card = await readFile(new URL("social-card.svg", publicDir), "utf8");
  const logo = `data:image/svg+xml;base64,${Buffer.from(mark).toString("base64")}`;
  await page.setContent(`<!doctype html><style>
    body { margin: 0; }
    @font-face{font-family:Newsreader;src:url(data:font/woff2;base64,${displayFont.toString("base64")});font-weight:200 800}
    @font-face{font-family:Geist;src:url(data:font/woff2;base64,${bodyFont.toString("base64")});font-weight:100 900}
    @font-face{font-family:"Special Elite";src:url(data:font/woff2;base64,${typeFont.toString("base64")})}
  </style>${card.replace('href="brand-mark.svg"', `href="${logo}"`)}`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: new URL("social-card.png", publicDir).pathname });
  console.log("Built favicon, app icons, and social card from brand-mark.svg.");
} finally {
  await browser.close();
}
