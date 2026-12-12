// Run with the app started, e.g. VERIFY_BASE_URL=http://127.0.0.1:5173 node scripts/verify-motion.mjs
import assert from "node:assert/strict";
import { chromium } from "playwright";
import assets from "../src/data/blobAssets.json" with { type: "json" };

const baseURL = process.env.VERIFY_BASE_URL || "http://127.0.0.1:5173";
const browser = await chromium.launch();
const page = await browser.newPage({ baseURL, viewport: { width: 1200, height: 800 } });
const errors = [];
page.on("pageerror", error => errors.push(error.message));
const next = () => page.keyboard.press("ArrowRight");
const pause = () => page.keyboard.press("Space");
const opacity = selector => page.locator(selector).evaluate(node => getComputedStyle(node).opacity);
const scale = () => page.locator(".realm-map-frame").evaluate(node =>
  new DOMMatrixReadOnly(getComputedStyle(node).transform).a);
const distance = () => page.locator(".journey-route-reveal").evaluate(node => node.style.strokeDashoffset);

async function realms() {
  let release;
  const blocked = new Promise(resolve => { release = resolve; });
  await page.route(assets.maps.world.url, async route => {
    await blocked;
    await route.continue();
  });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await page.locator(".realm-stage.is-loading").waitFor();
  assert.equal(await opacity(".realm-copy"), "0", "incoming titles must wait for the map");
  assert.equal(await opacity(".realm-spotlight"), "0", "incoming sigil must wait for the map");
  release();
  // Sample during the actual stroke, independent of download or decode time.
  await page.waitForFunction(() => {
    const pencil = document.querySelector(".realm-stage:not(.is-loading) .pencil-pass");
    if (!pencil) return false;
    const offset = parseFloat(getComputedStyle(pencil).strokeDashoffset);
    return offset > .5 && offset < .95;
  }, null, { timeout: 10_000 });
  const shading = () => page.locator(".pencil-pass").evaluate(node => parseFloat(getComputedStyle(node).strokeDashoffset));
  const partial = await shading();
  assert.ok(partial > 0 && partial < 1, "pencil should draw gradually");
  await pause();
  await page.waitForTimeout(100);
  const stopped = await shading();
  await page.waitForTimeout(220);
  assert.equal(await shading(), stopped, "shading continued during pause");
  await pause();
  await page.waitForTimeout(800);
  assert.equal(await shading(), 0, "pencil did not finish the region");
  await next();
  await page.waitForTimeout(210);
  // Compare the join itself. By the time a second browser query returns,
  // the new camera can already be several frames into its flight.
  const camera = page.locator(".realm-map-frame");
  const interrupted = await camera.evaluate(node => {
    const pose = new DOMMatrixReadOnly(getComputedStyle(node).transform);
    node.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
    return [pose.a, pose.e, pose.f];
  });
  await page.getByRole("heading", { name: "The Riverlands" }).waitFor();
  const resumed = await camera.evaluate(node => {
    const first = node.getAnimations()[0].effect.getKeyframes()[0];
    const pose = new DOMMatrixReadOnly(first.transform);
    return [pose.a, pose.e, pose.f];
  });
  for (const [i, value] of interrupted.entries()) {
    assert.ok(Math.abs(resumed[i] - value) < .01, "camera jumped on interruption");
  }
  await page.locator(".realm-stage:not(.is-loading)").waitFor();
  await page.waitForTimeout(290);
  await pause();
  await page.waitForTimeout(100);
  const held = await scale();
  await page.waitForTimeout(350);
  assert.equal(await scale(), held, "flight continued during pause");
  await pause();
  await page.waitForTimeout(900);
  assert.ok(Math.abs(await scale() - 2.28) < .001, "camera did not reach Riverlands");
}

async function journey() {
  await page.goto("/journeys/game-of-thrones/arya-stark");
  await page.locator(".journey-camera.is-following").waitFor();
  assert.equal(await page.locator("header .brand-mark").count(), 0, "journey header still shows the raven");
  assert.equal(await page.getByRole("link", { name: "Back to Home" }).getAttribute("href"), "/home");
  assert.equal(await page.getByRole("link", { name: "Realm map" }).getAttribute("href"), "/");
  await page.waitForTimeout(450);
  await pause();
  await page.getByRole("button", { name: "Continue" }).waitFor();
  const held = await distance();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(200);
  assert.equal(await distance(), held, "phone breakpoint reset route progress");
  await page.setViewportSize({ width: 1200, height: 800 });
  await pause();
  const jump = await page.evaluate(() => new Promise(resolve => {
    const title = document.querySelector(".journey-kicker").textContent;
    let last;
    function sample() {
      const { x, y } = document.querySelector(".journey-marker").getBoundingClientRect();
      if (document.querySelector(".journey-kicker").textContent !== title) {
        resolve(Math.hypot(x - last.x, y - last.y));
        return;
      }
      last = { x, y };
      requestAnimationFrame(sample);
    }
    sample();
    setTimeout(() => resolve(Infinity), 8000);
  }));
  assert.ok(jump < 10, `season transition displaced marker by ${jump}px`);
  await pause();
  await next();
  await page.getByText("Season 3 of 8", { exact: true }).waitFor();
  assert.equal(await opacity(".journey-copy"), "1", "paused navigation hid the chapter");
  for (let i = 3; i <= 8; i++) await next();
  await page.locator(".journey-complete-copy").waitFor();
  await page.waitForTimeout(1650);
  assert.equal(await opacity(".journey-copy"), "1", "paused completion hid the summary");
}

async function music() {
  // Observe the actual signal at the speakers, not just the button label.
  await page.addInitScript(() => {
    const connect = AudioNode.prototype.connect;
    AudioNode.prototype.connect = function (destination, ...args) {
      if (destination === this.context.destination) {
        window.meter = this.context.createAnalyser();
        connect.call(this, window.meter);
      }
      return connect.call(this, destination, ...args);
    };
  });
  await page.goto("/");
  const play = page.getByRole("button", { name: "Play Game of Thrones guitar theme" });
  const mute = page.getByRole("button", { name: "Mute Game of Thrones guitar theme" });
  await page.locator(".realm-stage:not(.is-loading)").waitFor();
  await page.locator("#atlas-opening").waitFor({ state: "detached" });
  // A restricted browser waits for a gesture before playing.
  await page.mouse.click(600, 400);
  await mute.waitFor();
  await page.waitForFunction(() => {
    const samples = new Float32Array(window.meter.fftSize);
    window.meter.getFloatTimeDomainData(samples);
    return samples.some(value => Math.abs(value) > .005);
  });
  await mute.click();
  await play.waitFor();
  await page.waitForFunction(() => window.meter.context.state === "suspended");
  await next();
  await page.getByRole("heading", { name: "The Vale" }).waitFor();
  assert.equal(await page.evaluate(() => window.meter.context.state), "suspended", "navigation overrode mute");
  await page.evaluate(() => localStorage.setItem("atlas-music-muted", "true"));
  await page.reload();
  await page.locator(".realm-stage:not(.is-loading)").waitFor();
  await page.mouse.click(600, 400);
  await mute.waitFor();
  await page.waitForFunction(() => window.meter?.context.state === "running");
  await page.getByRole("link", { name: "Characters", exact: true }).click();
  await page.waitForFunction(() => window.meter.context.state === "closed");
}

try {
  await realms();
  await journey();
  await music();
  assert.deepEqual(errors, []);
  console.log("Motion checks passed for loading, interruptions, pause, resize, season continuity, completion and guitar playback.");
} finally {
  await browser.close();
}
