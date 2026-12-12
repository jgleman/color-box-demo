/// <reference types="vitest/config" />
import { createServer, defineConfig, type ViteDevServer } from "vite";
import * as path from "path";
import { readFileSync } from "fs";
import react from "@vitejs/plugin-react";
import { injectSiteShell } from "./src/ts/Util/siteShell";
import { hasPrerenderMarker, injectPrerender } from "./src/ts/Util/prerender";

const projectDir = import.meta.dirname;

const BASE = "/color-box";

const colorBoxVersion: string = JSON.parse(
  readFileSync(
    path.resolve(projectDir, "node_modules/@jgleman/color-box/package.json"),
    "utf-8",
  ),
).version;

const PRERENDER_ENTRY = "/src/ts/learnPrerender.tsx";

/**
 * Renders the Learn app into its page through Vite's SSR loader, so it resolves the same aliases
 * and TSX as the browser bundle. In dev that is the running server; a build has none, so it
 * starts a throwaway one in middleware mode for the render.
 */
async function prerenderLearn(
  server: ViteDevServer | undefined,
): Promise<string> {
  if (server) {
    const { renderLearn } = await server.ssrLoadModule(PRERENDER_ENTRY);
    return renderLearn();
  }
  const renderer = await createServer({
    configFile: path.resolve(projectDir, "vite.config.ts"),
    server: { middlewareMode: true, hmr: false },
    appType: "custom",
    // Its own cache and no dependency pre-bundling: sharing node_modules/.vite overwrote a
    // running dev server's pre-bundled deps, which then answered 504 "Outdated Optimize Dep".
    cacheDir: path.resolve(projectDir, "node_modules/.vite-prerender"),
    optimizeDeps: { noDiscovery: true, include: [] },
  });
  try {
    const { renderLearn } = await renderer.ssrLoadModule(PRERENDER_ENTRY);
    return renderLearn();
  } finally {
    await renderer.close();
  }
}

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
    {
      name: "learn-prerender",
      transformIndexHtml: {
        order: "pre",
        handler: async (html, ctx) =>
          hasPrerenderMarker(html)
            ? injectPrerender(html, await prerenderLearn(ctx.server))
            : html,
      },
    },
  ],
  base: BASE,
  build: {
    rollupOptions: {
      // One entry per page.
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
