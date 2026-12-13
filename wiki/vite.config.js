import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { defineConfig } from "vite";
import assets from "./src/data/blobAssets.json";

const { maps } = assets;

// Start the requested route alongside React. Look up Vite's actual hashed
// chunks so no other page or character story needs to load speculatively.
function preloadAtlas() {
  return {
    name: "preload-atlas",
    transformIndexHtml(_, { bundle }) {
      const pages = {};
      for (const chunk of Object.values(bundle ?? {})) {
        if (chunk.type !== "chunk" || !chunk.isDynamicEntry || !chunk.name.endsWith("Page")) continue;
        pages[chunk.name] = [chunk.fileName, ...chunk.imports.filter(file => !bundle[file]?.isEntry)];
      }
      return [{
        tag: "script",
        injectTo: "head",
        children: `(() => {
          const path = location.pathname;
          const pages = ${JSON.stringify(pages)};
          const home = path === "/home" || path === "/wiki";
          const journey = path.startsWith("/journeys/") || path === "/danerys";
          const page = path === "/" ? pages.RealmTourPage : home ? pages.HomePage
            : journey ? pages.CharacterJourneyPage : pages.NotFoundPage;
          function preload(url, as) {
            const link = document.createElement("link");
            link.rel = as ? "preload" : "modulepreload";
            if (as) link.as = as;
            if (as === "image") link.fetchPriority = "high";
            if (as !== "image" || journey) link.crossOrigin = "anonymous";
            link.href = url;
            document.head.append(link);
          }
          if (path === "/" || journey) {
            const phone = path === "/" && matchMedia("(max-width: 880px)").matches;
            preload(phone ? ${JSON.stringify(maps.mobile.url)} : ${JSON.stringify(maps.world.url)}, "image");
          }
          if (home && !location.search) preload("/api/characters?limit=30&offset=0", "fetch");
          for (const file of page ?? []) preload("/" + file);
        })();`,
      }];
    },
  };
}

export default defineConfig({
  // Keep static property access tree-shakable in the large image manifest.
  json: { stringify: false },
  plugins: [react(), tailwindcss(), preloadAtlas()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
  server: {
    host: "127.0.0.1",
    port: 5173,
    proxy: {
      "/api": "http://127.0.0.1:4174",
    },
  },
  test: {
    environment: "jsdom",
    setupFiles: "./tests/setup.js",
  },
});
