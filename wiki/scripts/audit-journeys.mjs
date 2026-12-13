// Run alongside npm run dev. Capture a frame of each season and measure
// actual SVG positions at both sides of every automatic handoff.
import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
import { JOURNEY_CATALOG } from "../src/data/journeys/journeyCatalog.js";
import assets from "../src/data/blobAssets.json" with { type: "json" };

const baseURL = process.env.VERIFY_BASE_URL || "http://127.0.0.1:5173";
const round = Number(process.env.AUDIT_ROUND || 1);
const profiles = [
  [[1280, 780], [390, 844]],
  [[320, 568], [844, 390]],
  [[1440, 900], [430, 932]],
];
const stepMs = [64, 48, 32][round - 1];
if (!stepMs) throw new Error("Use AUDIT_ROUND=1, 2 or 3");
const runName = process.env.AUDIT_NAME || "journey-recheck";
if (!/^[a-z0-9-]+$/i.test(runName)) throw new Error("Invalid audit folder name");
const dirName = runName + "/round-" + round;
const output = new URL("../../artifacts/screenshots/" + dirName + "/", import.meta.url);
const viewports = profiles[round - 1];
const response = await fetch(assets.maps.world.url);
if (!response.ok) throw new Error(`World map returned ${response.status}`);
const body = Buffer.from(await response.arrayBuffer());
const browser = await chromium.launch();
const rows = [];
const roster = Object.values(JOURNEY_CATALOG).filter(c => !process.env.FILTER || new RegExp(process.env.FILTER).test(c.key));

async function audit(width, height) {
  const page = await browser.newPage({ baseURL, viewport: { width, height }, deviceScaleFactor: width > 900 ? .65 : 1 });
  // Keep Vite hot reloads from resetting the simulated playback clock.
  await page.routeWebSocket(/.*/, () => {});
  const issues = [];
  page.on("pageerror", error => issues.push(error.message));
  await page.route(assets.maps.world.url, route => route.fulfill({
    contentType: "image/webp", body, headers: { "access-control-allow-origin": "*" },
  }));
  // Step the real route callback on demand. Do not sleep through hundreds of
  // holds or infer smooth joins just from the source data.
  await page.addInitScript(stepMs => {
    let id = 0;
    let time = 0;
    const queue = new Map();
    window.requestAnimationFrame = f => { queue.set(++id, f); return id; };
    window.cancelAnimationFrame = key => queue.delete(key);
    window.step = () => {
      time += stepMs;
      const list = [...queue.values()];
      queue.clear();
      list.forEach(f => f(time));
    };
  }, stepMs);
  await page.goto("/missing", {waitUntil: "domcontentloaded"});
  await page.waitForFunction(()=>document.querySelector(".not-found-page") !== null,null,{polling:15});
  await page.addStyleTag({content: "* { animation: none !important; transition: none !important }"});
  await page.evaluate(async () => {
    const { loadAllPublishedJourneys } = await import("/src/data/journeys/journeyLoader.js");
    window.journeys = Object.fromEntries((await loadAllPublishedJourneys()).map(j => [j.key,j]));
  });
  const dir = new URL(`${width}/`, output);
  await mkdir(dir, {recursive:true});
  for (const [index, { key, characterName, journeyStatus }] of roster.entries()) {
    const prefix = key.replace("/", "__");
    await page.evaluate(key => {
      history.pushState({}, "", "/journeys/" + key);
      dispatchEvent(new PopStateEvent("popstate"));
    },key);
    const pending = journeyStatus === "deferred";
    await page.waitForFunction(({pending, characterName}) => {
      const stage = document.querySelector(pending ? ".pending-journey-stage" : ".journey-stage:has(.is-following)");
      return stage?.querySelector("h1")?.textContent === characterName;
    },{pending,characterName},{polling:25,timeout:6500});
    await page.evaluate(()=>document.fonts.ready);
    if (pending) await page.waitForFunction(() => {
      const ctx = document.querySelector(".journey-terrain")?.getContext("2d");
      return ctx && ctx.getImageData(0,0,1,1).data[3] > 0;
    }, null, {polling: 25, timeout: 6000});
    const seasons = await page.evaluate(k => window.journeys[k]?.seasons.map(s => s.season) ?? [0],key);
    let previous = null;
    for (const [i,number] of seasons.entries()) {
      const result = await page.evaluate(({key,i,previous,stepMs})=>{
        const errors = [];
        const stage = document.querySelector(".journey-stage");
        const rect = selector => stage.querySelector(selector)?.getBoundingClientRect();
        const overlay = [".journey-copy", ".cinematic-header a", ".atlas-nav", ".journey-controls"].map(rect).filter(Boolean);
        if (overlay.some(r=> r.left< -1 || r.right>innerWidth+1 || r.top< -1 || r.bottom>innerHeight+1)) errors.push("controls clipped");
        if (!window.journeys[key]) {
          if (stage.querySelector(".journey-stop, .journey-label, .journey-marker")) errors.push("unmapped pin");
          return {errors};
        }
        const s = window.journeys[key].seasons[i];
        const marker = stage.querySelector(".journey-marker");
        const path = stage.querySelector(".journey-route-reveal");
        const length = path.getTotalLength();
        const position = () => {
          const {e:x,f:y} = marker.getScreenCTM();
          const matrix = marker.transform.baseVal.consolidate().matrix;
          return {x,y,mapX:matrix.e,mapY:matrix.f};
        };
        const start = position();
        const note = s.stops.at(-1);
        if (["context", "memorial"].includes(note.depiction)
          && stage.querySelector(".journey-context")?.textContent !== note.evidenceType) errors.push("caption");
        const endpoint = stage.querySelector('[data-place-id="'+note.placeId+'"]');
        if (!endpoint || Math.hypot(endpoint.cx.baseVal.value-path.getPointAtLength(length).x,
          endpoint.cy.baseVal.value-path.getPointAtLength(length).y) > .1) errors.push("wrong destination");
        const first = path.getPointAtLength(0);
        const end = path.getPointAtLength(length);
        if (Math.hypot(first.x-start.mapX,first.y-start.mapY)>.1) errors.push("marker off origin");
        const gap = previous ? Math.hypot(previous.x-start.x,previous.y-start.y) : 0;
        if (previous && (gap > 1 || Math.hypot(previous.mapX-start.mapX,previous.mapY-start.mapY)>.1)) errors.push("handoff");
        const ids = new Set([s.continuity?.originPlaceId,...s.stops.map(t=>t.placeId)].filter(Boolean));
        for(const attr of ["data-place-id","data-label-id"]) {
          const actual = [...stage.querySelectorAll('['+attr+']')].map(n=>n.getAttribute(attr));
          if(actual.length!==ids.size || [...ids].some(id=>!actual.includes(id))) errors.push(attr);
        }
        if (stage.querySelector(".journey-city") || stage.querySelectorAll("[data-journey-origin]").length!==1) errors.push("extra pins");
        const pins = [...stage.querySelectorAll(".journey-stop")];
        const outerRadius = pin => pin.r.baseVal.value + parseFloat(getComputedStyle(pin).strokeWidth) / 2;
        for (const [index, a] of pins.entries()) {
          for (const b of pins.slice(index + 1)) {
            const distance = Math.hypot(a.cx.baseVal.value - b.cx.baseVal.value, a.cy.baseVal.value - b.cy.baseVal.value);
            if (distance < outerRadius(a) + outerRadius(b)) {
              errors.push("overlapping rings " + a.dataset.placeId + " / " + b.dataset.placeId);
            }
          }
        }
        let frames = 0;
        const hits = new Set();
        const duration = length ? length / 260 * 1000 : s.duration;
        for(let t=0; t<duration+650; t+=stepMs) {
          window.step();
          const {x,y}=position();
          frames++;
          if(x<10 || y<10 || x>innerWidth-10 || y>innerHeight-10) hits.add("outside");
          if(overlay.some(r=>x>r.left-10&&x<r.right+10&&y>r.top-10&&y<r.bottom+10)) hits.add("covered");
        }
        const last = position();
        for (const label of stage.querySelectorAll(".journey-label:not([visibility])")) {
          const b = label.getBoundingClientRect();
          if (b.left < 0 || b.top < 0 || b.right > innerWidth || b.bottom > innerHeight) hits.add("partial label");
        }
        const terrain = stage.querySelector(".journey-terrain");
        if (!terrain?.getContext("2d").getImageData(0,0,1,1).data[3]) hits.add("no map");
        if (stage.querySelector('[data-label-id="'+s.stops.at(-1).placeId+'"][visibility]')) hits.add("arrival label hidden");
        if(Math.hypot(end.x-last.mapX,end.y-last.mapY)>.1) errors.push("marker off endpoint");
        return {errors:[...errors,...hits],gap,frames,last};
      },{key,i,previous,stepMs});
      const entry = {key,width,height,season:number,fromSeason:seasons[i-1] ?? null,...result};
      previous=result.last;
      if(issues.length)entry.errors.push(...issues.splice(0));
      rows.push(entry);
      if (!process.env.GEOMETRY_ONLY && (round !== 2 || number === seasons.at(-1))) await page.screenshot({
        path:new URL(prefix+'-'+number+'.jpg',dir).pathname,quality:78,timeout:5000
      });
      if(i<seasons.length-1) {
        await page.evaluate(()=>{window.step()});
        await page.waitForFunction(num=>document.querySelector(".journey-kicker")?.textContent.startsWith("Season "+num+" "),seasons[i+1],{polling:15,timeout:2000});
      }
    }
    if(index%25===0)console.log(width,index+1,key,rows.length);
  }
  await page.close();
}
try {
  await Promise.all(viewports.map(dims=>audit(...dims)));
} finally {
  await browser.close();
  await mkdir(output,{recursive:true});
  const completed = new Set(rows.map(row => row.key)).size === roster.length
    && viewports.every(([width]) => rows.some(row => row.width === width && row.key === roster.at(-1)?.key));
  const name = !completed || process.env.FILTER ? "partial" : "checks";
  await writeFile(new URL(name + ".json", output), JSON.stringify(rows, null, 2));
}
if (!process.env.FILTER) {
  for (const [width] of viewports) {
    const actual = rows.filter(r => r.width === width);
    const joins = actual.filter(r => r.fromSeason).length;
    const seasons = new Set(actual.map(r => r.key + "/" + r.season));
    if (new Set(actual.map(r => r.key)).size !== 203 || actual.length !== 601 ||
      seasons.size !== actual.length || joins !== 398) {
      throw new Error("Missing characters or season handoffs at " + width);
    }
    console.log({ round, width, characters: 203, totalJoins: joins,
      maxGap: Math.max(...actual.map(r => r.gap)), frames: actual.reduce((n,r) => n + r.frames,0) });
  }
}
const bad = rows.filter(e=>e.errors.length);
console.log({pages:roster.length,frames:rows.reduce((n,r)=>n+(r.frames||0),0),views:rows.length,failures:bad.length});
if (bad.length) {console.log(bad.slice(0,5)); process.exitCode=1}
