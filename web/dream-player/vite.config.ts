import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  build: {
    // The playable page now lives at tariolle.com/dash-vmc/; this build is for local development.
    outDir: "dist",
    emptyOutDir: true,
    assetsDir: "assets",
    assetsInlineLimit: 0,
    target: "es2022",
  },
  worker: {
    format: "es",
  },
});
