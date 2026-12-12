import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { defineConfig } from "vite";
import assets from "./src/data/blobAssets.json";

const { maps } = assets;

// Request only the illustration needed for the initial URL, in parallel with
// React. Reuse the manifest so asset revisions cannot leave a stale preload.
function preloadAtlas() {
  return {
    name: "preload-atlas",
    transformIndexHtml() {
      return [{
        tag: "script",
        injectTo: "head",
        children: `(() => {
          const path = location.pathname;
          if (path !== "/" && !path.startsWith("/journeys/") && path !== "/danerys") return;
          const phone = path === "/" && matchMedia("(max-width: 880px)").matches;
          const image = document.createElement("link");
          image.rel = "preload";
          image.as = "image";
          image.fetchPriority = "high";
          image.href = phone ? ${JSON.stringify(maps.mobile.url)} : ${JSON.stringify(maps.world.url)};
          document.head.append(image);
        })();`,
      }];
    },
  };
}

export default defineConfig({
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
