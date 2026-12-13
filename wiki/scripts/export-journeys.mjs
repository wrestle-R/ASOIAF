// Export what the app actually loads, including carried origins and SVG paths.
// Vite resolves the same lazy imports as the browser without opening a port.
import { createHash } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const root = fileURLToPath(new URL("../", import.meta.url));
const server = await createServer({
  root,
  configFile: false,
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
});
try {
  const { JOURNEY_MAP, PLACES, PLACE_COORDINATE_AUDIT, JOURNEY_CATALOG_KEYS, loadAllPublishedJourneys } =
    await server.ssrLoadModule("/src/data/journeys/publishedJourneys.js");
  const journeys = await loadAllPublishedJourneys();
  const keys = new Set(journeys.map(journey => journey.key));
  if (keys.size !== journeys.length || keys.size !== JOURNEY_CATALOG_KEYS.length ||
    JOURNEY_CATALOG_KEYS.some(key => !keys.has(key))) {
    throw new Error("Journey modules and catalogue do not match");
  }
  const used = new Set(journeys.flatMap(j => j.seasons.flatMap(s => s.stops.map(t => t.placeId))));
  const places = Object.fromEntries([...used].sort().map(id => [
    id, { ...PLACES[id], coordinateAudit: PLACE_COORDINATE_AUDIT[id] },
  ]));
  const data = JSON.stringify({ map: JOURNEY_MAP, places, journeys }, null, 2) + "\n";
  const output = new URL("../.data/journeys.json", import.meta.url);
  await mkdir(new URL(".", output), { recursive: true });
  await writeFile(output, data);
  console.log(createHash("sha256").update(data).digest("hex") + "  journeys.json");
} finally {
  await server.close();
}
