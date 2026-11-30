import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import fs from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";

/** Serve /preview.html from public during local dev/preview. */
function previewHtmlPlugin(): Plugin {
  const file = path.resolve(__dirname, "public/preview.html");
  const serve = (
    reqUrl: string | undefined,
    res: import("http").ServerResponse,
    next: () => void,
  ) => {
    const url = reqUrl?.split("?")[0] ?? "";
    if (url !== "/preview.html" && url !== "/preview") {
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

export default defineConfig({
  base: "/",
  resolve: {
    tsconfigPaths: true,
  },
  server: {
    host: true,
    allowedHosts: true,
    watch: {
      ignored: ["**/.output/**", "**/.nitro/**", "**/.vercel/**"],
    },
  },
  plugins: [
    previewHtmlPlugin(),
    tailwindcss(),
    tanstackStart(),
    nitro(),
    viteReact(),
  ],
});
