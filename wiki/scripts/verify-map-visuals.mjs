import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";
import blobAssets from "../src/data/blobAssets.json" with { type: "json" };

const REALM_NAMES = [
  "The North",
  "The Vale",
  "The Riverlands",
  "Iron Islands",
  "The Westerlands",
  "The Crownlands",
  "The Stormlands",
  "The Reach",
  "Dorne",
];

const baseUrl = process.env.MAP_VERIFY_URL
  || process.env.VERIFY_BASE_URL
  || "http://127.0.0.1:5173/";
const outputDir = new URL("../../artifacts/screenshots/map-verification/", import.meta.url);
const failures = [];
const blobAssetCache = new Map();

await mkdir(outputDir, { recursive: true });
const browser = await chromium.launch({ headless: true });

async function newVerifiedContext(options) {
  const context = await browser.newContext(options);

  // Chromium's Opaque Response Blocking can reject otherwise valid public Blob
  // images while a local development origin is under test. Node's request
  // layer still verifies the real URL and response, then fulfils it as a test
  // resource so the browser can decode and visually exercise the actual asset.
  await context.route("https://*.public.blob.vercel-storage.com/**", async (route) => {
    try {
      const url = route.request().url();
      let asset = blobAssetCache.get(url);
      if (!asset) {
        asset = fetch(url, { headers: { "user-agent": "ASOIAF-visual-verifier/1.0" } })
          .then(async (response) => {
            if (!response.ok) throw new Error(`Blob asset returned ${response.status}: ${url}`);
            return {
              status: response.status,
              headers: Object.fromEntries(response.headers.entries()),
              body: Buffer.from(await response.arrayBuffer()),
            };
          })
          .catch((error) => {
            blobAssetCache.delete(url);
            throw error;
          });
        blobAssetCache.set(url, asset);
      }
      await route.fulfill(await asset);
    } catch (error) {
      // Rapid realm changes intentionally cancel the previous image/preload.
      if (!/Route is already handled|Request context disposed/.test(error.message)) throw error;
    }
  });

  return context;
}

async function closeVerifiedContext(context) {
  await context.unrouteAll({ behavior: "ignoreErrors" });
  await context.close();
}

async function collectErrors(page, label) {
  const errors = [];
  page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
  page.on("pageerror", (error) => errors.push(error.message));
  return () => errors.length && failures.push(`${label}: ${errors.join(" | ")}`);
}

async function mapGeometry(page) {
  return page.locator(".realm-map-frame").evaluate((node) => {
    const rect = node.getBoundingClientRect();
    return {
      left: rect.left,
      right: rect.right,
      top: rect.top,
      bottom: rect.bottom,
      width: innerWidth,
      height: innerHeight,
    };
  });
}

// The heading mounts before its image decodes. Measure the final framing,
// not the outgoing plate or the sigil's first (zero-scale) animation frame.
async function waitForLanding(page) {
  await page.waitForFunction(() => {
    const stage = document.querySelector(".realm-stage:not(.is-loading)");
    const image = stage?.querySelector(".realm-map-image");
    const sigil = stage?.querySelector(".realm-sigil");
    return image?.complete && image.naturalWidth && sigil
      && [...stage.querySelectorAll(".realm-map-frame, .realm-spotlight")].flatMap(el => el.getAnimations({ subtree: true }))
        .every(animation => animation.playState === "finished");
  }, undefined, { timeout: 5500 });
}

async function assertAnnotation(page, label, expectedSigilSize) {
  if (await page.locator(".realm-capital-link").count()) {
    failures.push(`${label}: capital pointer remains`);
  }
  await waitForLanding(page);
  const sigilSize = await page.locator(".realm-sigil").evaluate((node) => {
    const rect = node.getBoundingClientRect();
    return {
      width: node.offsetWidth,
      height: node.offsetHeight,
      inView: rect.left >= 0 && rect.right <= innerWidth && rect.top >= 0 && rect.bottom <= innerHeight,
    };
  });
  if (!sigilSize.inView) failures.push(`${label}: cutout is clipped`);
  if (Math.abs(sigilSize.width - expectedSigilSize) > 2 || Math.abs(sigilSize.height - expectedSigilSize) > 2) {
    failures.push(`${label}: expected ${expectedSigilSize}px sigil, received ${sigilSize.width}x${sigilSize.height}`);
  }
}

// Step through the settled frames while paused. The contrast masks feather out
// past the printed words, so only test the central ink area of each window.
async function checkLettering(page, label) {
  await page.evaluate(() => document.fonts.ready);
  for (const name of REALM_NAMES) {
    await page.getByRole("button", { name, exact: true }).click();
    await page.getByRole("heading", { name, exact: true }).waitFor();
    const collisions = await page.evaluate(() => {
      const rect = selector => document.querySelector(selector).getBoundingClientRect();
      const overlaps = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
      const issues = [];
      const title = rect(".realm-copy");
      if (overlaps(title, rect(".house-ink"))) issues.push("title covers house name");
      if (overlaps(title, rect(".realm-sigil"))) issues.push("title covers shield");
      const labels = [...document.querySelectorAll(".realm-lettering")];
      if (!labels.length) issues.push("no printed labels");
      const ink = [...document.querySelectorAll(".story-stroke")].flatMap(path => {
        const matrix = path.getScreenCTM();
        const length = path.getTotalLength();
        return Array.from({ length: 41 }, (_, i) => path.getPointAtLength(length * i / 40).matrixTransform(matrix));
      });
      const hasInk = area => ink.some(p => p.x > area.left && p.x < area.right && p.y > area.top && p.y < area.bottom);
      if (hasInk(title)) issues.push("title covers arrow");
      for (const node of labels) {
        const { x, y, width, height } = node.getBoundingClientRect();
        const area = { left: x + width * .2, right: x + width * .8, top: y + height * .3, bottom: y + height * .7 };
        for (const selector of [".house-ink", ".realm-sigil", ".realm-copy", ".realm-controls", ".cinematic-header"]) {
          if (overlaps(area, rect(selector))) issues.push(selector);
        }
        if (hasInk(area)) issues.push("arrow or ring");
      }
      return issues;
    });
    if (collisions.length) failures.push(`${label}: ${name} overlap with ${collisions.join(", ")}`);
  }
  await page.getByRole("button", { name: REALM_NAMES[0], exact: true }).click();
}

async function assertCompleteMap(page, label) {
  try {
    await page.getByRole("button", { name: "Replay", exact: true }).waitFor({ timeout: 40000 });
  } catch (error) {
    console.error(label, await page.evaluate(() => ({
      heading: document.querySelector("h1")?.textContent,
      controls: [...document.querySelectorAll("button")].map((button) => button.textContent),
      imageReady: document.querySelector(".realm-map-image")?.complete,
      imageWidth: document.querySelector(".realm-map-image")?.naturalWidth,
      documentReady: document.readyState,
    })));
    throw error;
  }
  await page.waitForTimeout(1300);
  if (await page.locator(".realm-copy, .realm-capital-link, .realm-shading, .realm-spotlight, .realm-vignette, .realm-progress").count()) {
    failures.push(`${label}: realm overlays remain over the complete map`);
  }
  const charactersHref = await page.getByRole("link", { name: "Explore Characters", exact: true }).getAttribute("href");
  if (charactersHref !== "/home") failures.push(`${label}: complete-map character action targets ${charactersHref}`);
  const layout = label === "tour-desktop" ? "world" : "mobile";
  const source = await page.locator(".realm-map-image").getAttribute("src");
  if (source !== blobAssets.maps[layout].url) {
    failures.push(`${label}: complete map uses wrong source ${source}`);
  }
  const geometry = await mapGeometry(page);
  const tolerance = 1.5;
  if (
    geometry.left < -tolerance
    || geometry.right > geometry.width + tolerance
    || geometry.top < -tolerance
    || geometry.bottom > geometry.height + tolerance
  ) {
    failures.push(`${label}: complete map is cropped (${JSON.stringify(geometry)})`);
  }
}

async function assertViewportLocked(page, label) {
  const before = await page.evaluate(() => ({
    bodyOverflow: getComputedStyle(document.body).overflow,
    documentOverflow: getComputedStyle(document.documentElement).overflow,
    scrollHeight: document.documentElement.scrollHeight,
    viewportHeight: document.documentElement.clientHeight,
    scrollY: window.scrollY,
  }));

  if (before.bodyOverflow !== "hidden" || before.documentOverflow !== "hidden") {
    failures.push(`${label}: document overflow is not locked`);
  }
  if (before.scrollHeight > before.viewportHeight + 1) {
    failures.push(`${label}: page height exceeds the viewport`);
  }
  if (before.scrollY !== 0) failures.push(`${label}: page did not begin at the viewport origin`);

  await page.mouse.wheel(0, 600);
  await page.waitForTimeout(100);
  if (await page.evaluate(() => window.scrollY) !== 0) failures.push(`${label}: wheel input scrolled the page`);
}

async function tapRealmEdge(page, viewport, direction, expectedRealm, label) {
  const x = viewport.width * (direction === "next" ? 0.82 : 0.18);

  for (let attempt = 0; attempt < 2; attempt += 1) {
    await page.touchscreen.tap(x, viewport.height * 0.5);
    try {
      await page.getByRole("heading", { name: expectedRealm, exact: true }).waitFor({ timeout: 4_000 });
      return;
    } catch (error) {
      if (attempt === 1) {
        failures.push(`${label}: ${direction} edge tap did not reach ${expectedRealm}`);
        return;
      }
    }
  }
}

async function verifyAutoplayLoadGate() {
  const label = "tour-load-gate";
  const context = await newVerifiedContext({ viewport: { width: 1440, height: 900 } });
  let releaseMap;
  const mapGate = new Promise((resolve) => {
    releaseMap = resolve;
  });

  await context.route(blobAssets.maps.world.url, async (route) => {
    await mapGate;
    await route.fallback();
  });

  const page = await context.newPage();
  const reportErrors = await collectErrors(page, label);

  try {
    await page.goto(new URL("/", baseUrl).href, { waitUntil: "domcontentloaded" });
    await page.getByRole("heading", { name: "The North", exact: true }).waitFor();

    const heldMapWidth = await page.locator(".realm-map-image").evaluate((image) => image.naturalWidth);
    if (heldMapWidth !== 0) {
      failures.push(`${label}: critical map decoded before the test released it`);
    }

    // Wait past a full 2,280ms shot, including its reading hold.
    await page.waitForTimeout(2_600);
    if (!await page.getByRole("heading", { name: "The North", exact: true }).count()) {
      failures.push(`${label}: autoplay advanced before the full page and critical map loaded`);
    }

    if (!await page.locator("#atlas-opening").isVisible()) {
      failures.push(`${label}: the opening disappeared while the map was still loading`);
    }
    releaseMap();
    await page.waitForLoadState("load");
    await page.locator("#atlas-opening").waitFor({ state: "detached", timeout: 2_000 });
    await page.waitForFunction(() => {
      const image = document.querySelector(".realm-map-image");
      return image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0;
    });
    await page.getByRole("heading", { name: "The Vale", exact: true }).waitFor({ timeout: 5_500 });
  } finally {
    releaseMap();
    reportErrors();
    await closeVerifiedContext(context);
  }
}

try {
  await verifyAutoplayLoadGate();

  {
    const context = await newVerifiedContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    const reportErrors = await collectErrors(page, "tour-desktop");
    await page.goto(new URL("/", baseUrl).href, { waitUntil: "networkidle" });
    await page.getByRole("heading", { name: "The North", exact: true }).waitFor();
    if (await page.locator(".landing-page, .realm-poster, .house-marker, .map-detail-panel").count()) {
      failures.push("tour-desktop: retired landing, poster picker, or interactive map UI remains");
    }
    if (await page.locator(".realm-map-image").count() !== 1) {
      failures.push("tour-desktop: live tour does not use one persistent map image");
    }
    const source = await page.locator(".realm-map-image").getAttribute("src");
    if (source !== blobAssets.maps.world.url) failures.push(`tour-desktop: wrong world map source ${source}`);
    await assertAnnotation(page, "tour-desktop", 144);

    await page.keyboard.press("ArrowRight");
    await page.getByRole("heading", { name: "The Vale", exact: true }).waitFor();
    if (await page.locator(".realm-map-image").getAttribute("src") !== source) {
      failures.push("tour-desktop: base map changed between realms");
    }
    if (await page.locator(".realm-shading").getAttribute("data-realm") !== "vale") {
      failures.push("tour-desktop: shading did not move to the Vale");
    }
    await page.keyboard.press("ArrowLeft");
    await page.getByRole("heading", { name: "The North", exact: true }).waitFor();
    await waitForLanding(page);

    const initialTransform = await page.locator(".realm-map-frame").evaluate((node) => getComputedStyle(node).transform);
    await page.getByRole("button", { name: "Pause", exact: true }).click();
    await page.waitForTimeout(2600);
    if (!await page.getByRole("heading", { name: "The North", exact: true }).count()) {
      failures.push("tour-desktop: pause did not freeze the realm");
    }
    const pausedTransform = await page.locator(".realm-map-frame").evaluate((node) => getComputedStyle(node).transform);
    await checkLettering(page, "tour-desktop");
    if (pausedTransform !== initialTransform) failures.push("tour-desktop: camera moved while paused");
    await page.getByRole("button", { name: "Continue", exact: true }).click();
    await page.getByRole("heading", { name: "The Vale", exact: true }).waitFor({ timeout: 5500 });
    await waitForLanding(page);
    const movedTransform = await page.locator(".realm-map-frame").evaluate((node) => getComputedStyle(node).transform);
    if (movedTransform === pausedTransform) failures.push("tour-desktop: camera did not move between realms");
    await page.screenshot({ path: new URL("tour-desktop-vale.png", outputDir).pathname });

    await assertCompleteMap(page, "tour-desktop");
    await page.screenshot({ path: new URL("tour-desktop-complete.png", outputDir).pathname });
    await page.keyboard.press("ArrowLeft");
    await page.getByRole("heading", { name: "Dorne", exact: true }).waitFor();
    await page.keyboard.press("ArrowRight");
    await page.getByRole("button", { name: "Replay", exact: true }).waitFor();
    await page.getByRole("button", { name: "Replay", exact: true }).click();
    await page.getByRole("heading", { name: "The North", exact: true }).waitFor();
    reportErrors();
    await closeVerifiedContext(context);
  }

  for (const viewport of [
    { name: "phone-portrait", width: 390, height: 844, verifyComplete: true },
    { name: "phone-landscape", width: 844, height: 390, verifyComplete: false },
  ]) {
    const context = await newVerifiedContext({
      viewport: { width: viewport.width, height: viewport.height },
      hasTouch: true,
    });
    const page = await context.newPage();
    const reportErrors = await collectErrors(page, viewport.name);
    await page.goto(new URL("/", baseUrl).href, { waitUntil: "networkidle" });
    await page.locator(".realm-stage").waitFor();
    await assertViewportLocked(page, viewport.name);
    const source = await page.locator(".realm-map-image").getAttribute("src");
    if (source !== blobAssets.maps.mobile.url) {
      failures.push(`${viewport.name}: wrong portrait map source ${source}`);
    }
    await assertAnnotation(page, viewport.name, viewport.width > viewport.height ? 66 : 82);
    await page.getByRole("button", { name: "Pause", exact: true }).click();
    if (!await page.getByRole("heading", { name: "The North", exact: true }).count()) {
      failures.push(`${viewport.name}: pause control advanced the realm`);
    }
    await page.keyboard.press("ArrowRight");
    await page.getByRole("heading", { name: "The Vale", exact: true }).waitFor();
    await page.keyboard.press("ArrowLeft");
    await page.getByRole("heading", { name: "The North", exact: true }).waitFor();
    await tapRealmEdge(page, viewport, "next", "The Vale", viewport.name);
    await tapRealmEdge(page, viewport, "previous", "The North", viewport.name);
    const geometry = await mapGeometry(page);
    if (geometry.left > 0 || geometry.right < geometry.width || geometry.top > 0 || geometry.bottom < geometry.height) {
      failures.push(`${viewport.name}: camera exposes an empty map edge`);
    }
    await page.screenshot({ path: new URL(`${viewport.name}-north.png`, outputDir).pathname });
    await checkLettering(page, viewport.name);
    await page.getByRole("button", { name: "Continue", exact: true }).click();
    if (viewport.verifyComplete) {
      for (const [index, realmName] of REALM_NAMES.entries()) {
        await page.getByRole("heading", { name: realmName, exact: true }).waitFor({ timeout: 5500 });
        await waitForLanding(page);
        await page.screenshot({
          path: new URL(`${viewport.name}-realm-${String(index + 1).padStart(2, "0")}.png`, outputDir).pathname,
        });
      }
      await assertCompleteMap(page, viewport.name);
      await page.screenshot({ path: new URL(`${viewport.name}-complete.png`, outputDir).pathname });
    }
    reportErrors();
    await closeVerifiedContext(context);
  }

  for (const path of ["/map", "/docs", "/docs/reading-a-journey", "/the-page-that-was-promised"]) {
    const label = path.startsWith("/docs")
      ? path.slice(1).replace("/", "-")
      : path === "/map" ? "retired-map-route" : "unknown-route";
    const context = await newVerifiedContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    const reportErrors = await collectErrors(page, label);
    await page.goto(new URL(path, baseUrl).href, { waitUntil: "networkidle" });
    await page.getByRole("heading", { name: "This page has been lost to history.", exact: true }).waitFor();
    if (new URL(page.url()).pathname !== path) failures.push(`${label}: URL redirected unexpectedly`);
    const returnHref = await page.getByRole("link", { name: "Realm Map", exact: true }).getAttribute("href");
    const charactersHref = await page.getByRole("link", { name: "Explore Characters", exact: true }).getAttribute("href");
    if (returnHref !== "/" || charactersHref !== "/home") failures.push(`${label}: 404 actions are incorrect`);
    await page.screenshot({ path: new URL(`${label}.png`, outputDir).pathname });
    reportErrors();
    await closeVerifiedContext(context);
  }
} finally {
  await browser.close();
}

if (failures.length) {
  console.error(`Map tour verification failed:\n${failures.join("\n")}`);
  process.exitCode = 1;
} else {
  console.log("Root tour verification passed: load-gated autoplay, complete map, responsive sigils, and 404 routes.");
}
