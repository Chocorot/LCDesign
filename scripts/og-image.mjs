// Generates the 1200x630 Open Graph preview image for the showcase site
// (showcase/public/og-image.png) using the real Monocraft font, Green theme
// colours, dot grid and logo SVG.
// Run after changing the branding: node scripts/og-image.mjs
import { readFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { chromium } from "playwright-core"

const root = new URL("../", import.meta.url)
const fontRegular = readFileSync(new URL("src/fonts/Monocraft-core.woff2", root)).toString("base64")
const fontBold = readFileSync(new URL("src/fonts/Monocraft-Bold-core.woff2", root)).toString("base64")
const faviconSvg = readFileSync(new URL("showcase/public/favicon.svg", root), "utf8")
const { version } = JSON.parse(readFileSync(new URL("package.json", root), "utf8"))
const outPath = fileURLToPath(new URL("showcase/public/og-image.png", root))

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>
  @font-face {
    font-family: "Monocraft";
    src: url("data:font/woff2;base64,${fontRegular}") format("woff2");
    font-weight: 400;
  }
  @font-face {
    font-family: "Monocraft";
    src: url("data:font/woff2;base64,${fontBold}") format("woff2");
    font-weight: 700;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --px: 3px;
    --bg: #9bbc0f;
    --on: #222b18;
    --mid: color-mix(in srgb, var(--on) 65%, var(--bg));
    --ghost: color-mix(in srgb, var(--on) 7%, var(--bg));
    --grid: color-mix(in srgb, var(--bg) 22%, transparent);
  }
  html, body {
    width: 1200px;
    height: 630px;
    overflow: hidden;
    font-family: "Monocraft", monospace;
    color: var(--on);
    background:
      linear-gradient(90deg, var(--bg) 0 1px, transparent 1px) 0 0 / var(--px) var(--px),
      linear-gradient(var(--bg) 0 1px, transparent 1px) 0 0 / var(--px) var(--px),
      var(--ghost);
    -webkit-font-smoothing: none;
  }
  .screen {
    position: relative;
    width: 1200px;
    height: 630px;
    padding: 54px 66px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 54px;
    border: 9px solid var(--on);
  }
  .screen::after {
    content: "";
    position: absolute;
    inset: 0;
    pointer-events: none;
    background:
      linear-gradient(90deg, var(--grid) 0 1px, transparent 1px) 0 0 / var(--px) var(--px),
      linear-gradient(var(--grid) 0 1px, transparent 1px) 0 0 / var(--px) var(--px);
  }
  .copy {
    display: flex;
    flex-direction: column;
    gap: 24px;
    max-width: 630px;
  }
  .brand {
    display: flex;
    align-items: center;
    gap: 18px;
    font-size: 36px;
    line-height: 42px;
    font-weight: 700;
  }
  .brand svg {
    width: 54px;
    height: 54px;
    display: block;
  }
  h1 {
    font-size: 54px;
    line-height: 66px;
    font-weight: 400;
  }
  .lead {
    font-size: 24px;
    line-height: 36px;
    color: var(--mid);
  }
  .install {
    display: inline-block;
    align-self: flex-start;
    padding: 12px 18px;
    background: var(--on);
    color: var(--bg);
    font-size: 21px;
    line-height: 27px;
  }
  .device {
    width: 360px;
    flex: none;
    background: var(--on);
    color: var(--bg);
    padding: 18px 18px 15px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .device-bar {
    display: flex;
    justify-content: space-between;
    font-size: 18px;
    line-height: 24px;
  }
  .panel {
    background: var(--bg);
    color: var(--on);
    padding: 15px;
    display: flex;
    flex-direction: column;
    gap: 15px;
  }
  .win {
    border: 3px solid var(--on);
    box-shadow: 6px 6px 0 var(--on);
    background: var(--bg);
  }
  .titlebar {
    height: 33px;
    display: flex;
    align-items: center;
    padding: 0 9px;
    border-bottom: 3px solid var(--on);
    background:
      repeating-linear-gradient(var(--bg) 0 3px, var(--on) 3px 6px) 0 6px / 100% 21px no-repeat,
      var(--bg);
  }
  .titlebar span {
    margin: 0 auto;
    padding: 0 9px;
    background: var(--bg);
    font-size: 18px;
    line-height: 24px;
  }
  .win-body {
    padding: 15px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    font-size: 18px;
    line-height: 24px;
  }
  .item-on {
    background: var(--on);
    color: var(--bg);
    padding: 3px 9px;
  }
  .item {
    padding: 3px 9px;
  }
  .bar {
    display: flex;
    gap: 3px;
    border: 3px solid var(--on);
    padding: 3px;
  }
  .seg { flex: 1; height: 12px; background: var(--on); }
  .seg.off { background: color-mix(in srgb, var(--on) 16%, var(--bg)); }
  .btn-row { display: flex; justify-content: flex-end; gap: 12px; padding-top: 6px; }
  .btn {
    border: 3px solid var(--on);
    padding: 6px 15px;
    background: var(--on);
    color: var(--bg);
    box-shadow: 0 0 0 3px var(--bg), 0 0 0 6px var(--on);
  }
  .url {
    font-size: 18px;
    line-height: 24px;
    color: var(--mid);
  }
</style>
</head>
<body>
  <div class="screen">
    <div class="copy">
      <div class="brand">${faviconSvg}<span>LCDesign</span></div>
      <h1>A React UI kit that looks like an LCD.</h1>
      <p class="lead">STN panels, 1-bit Mac UI, two-colour themes, real pixel grid. 35+ accessible components.</p>
      <div class="install">npm i @chocorot/lcdesign radix-ui</div>
      <div class="url">lcdesign.chocorot.net · v${version}</div>
    </div>
    <div class="device">
      <div class="device-bar"><span>LCD-160</span><span>■ POWER</span></div>
      <div class="panel">
        <div class="win">
          <div class="titlebar"><span>Display</span></div>
          <div class="win-body">
            <div class="item-on">&gt; Green</div>
            <div class="item">  Blue</div>
            <div class="item">  Navy</div>
            <div class="bar">
              <span class="seg"></span><span class="seg"></span><span class="seg"></span>
              <span class="seg"></span><span class="seg"></span><span class="seg"></span>
              <span class="seg"></span><span class="seg off"></span><span class="seg off"></span>
            </div>
            <div class="btn-row"><span class="btn">Start</span></div>
          </div>
        </div>
      </div>
      <div class="device-bar"><span>Green · light</span><span>160x144</span></div>
    </div>
  </div>
</body>
</html>`

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })
await page.setContent(html, { waitUntil: "load" })
await page.evaluate(() => document.fonts.ready)
await page.screenshot({ path: outPath })
await browser.close()
console.log("wrote showcase/public/og-image.png (1200x630)")
