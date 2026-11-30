import fs from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";
import { defineConfig as defineLovableConfig } from "@lovable.dev/vite-tanstack-config";

/** Public URL path (trailing slash). Must match Nginx `location` and preview.html. */
const PRODUCTION_BASE = "/brioso-details/";

/** Serve /preview.html (and base+/preview.html) from public/preview.html to avoid 404. */
function previewHtmlPlugin(): Plugin {
  const file = path.resolve(__dirname, "public/preview.html");
  const serve = (reqUrl: string | undefined, res: import("http").ServerResponse, next: () => void) => {
    const url = reqUrl?.split("?")[0] ?? "";
    const isPreview =
      url === "/preview.html" ||
      url === `${PRODUCTION_BASE}preview.html` ||
      url === "/preview" ||
      url === `${PRODUCTION_BASE}preview`;
    if (!isPreview) {
      next();
      return;
    }
    if (!fs.existsSync(file)) {
      next();
      return;
    }
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.statusCode = 200;
    fs.createReadStream(file).pipe(res);
  };

  return {
    name: "brioso-preview-html",
    configureServer(server) {
      server.middlewares.use((req, res, next) => serve(req.url, res, next));
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => serve(req.url, res, next));
    },
  };
}

export default defineLovableConfig({
  cloudflare: false,
  vite: {
    base: PRODUCTION_BASE,
    plugins: [previewHtmlPlugin()],
    server: {
      allowedHosts: ["demo.sourapps.com", "localhost", "127.0.0.1"],
    },
    preview: {
      allowedHosts: ["demo.sourapps.com", "localhost", "127.0.0.1"],
    },
  },
});
