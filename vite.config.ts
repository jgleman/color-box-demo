/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import * as path from "path";
import { readFileSync } from "fs";
import react from "@vitejs/plugin-react";
import { injectSiteShell } from "./src/ts/Util/siteShell";

const projectDir = import.meta.dirname;

const BASE = "/color-box";

const colorBoxVersion: string = JSON.parse(
  readFileSync(
    path.resolve(projectDir, "node_modules/@jgleman/color-box/package.json"),
    "utf-8",
  ),
).version;

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: "html-site-shell",
      // Runs before Vite's own HTML processing, so the injected markup is handled like the rest
      // of the page.
      transformIndexHtml: {
        order: "pre",
        handler: (html) =>
          injectSiteShell(html, { base: BASE, version: colorBoxVersion }),
      },
    },
  ],
  base: BASE,
  build: {
    rollupOptions: {
      // One entry per page. Dev-only mock pages (mock-*.html) stay out.
      input: {
        main: path.resolve(projectDir, "index.html"),
        learn: path.resolve(projectDir, "learn/index.html"),
      },
    },
  },
  test: {
    include: ["src/**/*.test.{ts,tsx}"],
  },
  resolve: {
    alias: [
      { find: "@", replacement: path.resolve(projectDir, "src") },
      { find: "@assets", replacement: path.resolve(projectDir, "src/assets") },
      { find: "@util", replacement: path.resolve(projectDir, "src/ts/Util") },
      {
        find: "@components",
        replacement: path.resolve(projectDir, "src/ts/Components"),
      },
    ],
  },
});
