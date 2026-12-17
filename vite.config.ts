/* © 2026 CoFiber Inc. All rights reserved. */
import { defineConfig, type PreviewServer, type ViteDevServer } from "vite";
import react from "@vitejs/plugin-react";
import site from "./package.json";

// Match the static host's directory URL before Vite falls back to the React homepage.
function serveJourney({ middlewares }: ViteDevServer | PreviewServer) {
  middlewares.use((req, res, next) => {
    const url = req.url ?? "";
    const path = url.split("?")[0];
    if (path === "/how-it-works") {
      res.writeHead(308, { Location: url.replace(path, path + "/") });
      return res.end();
    }
    if (path === "/how-it-works/") {
      req.url = url.replace(path, path + "index.html");
    }
    next();
  });
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: "how-it-works-directory",
      configureServer: serveJourney,
      configurePreviewServer: serveJourney,
    },
  ],
  build: {
    license: { fileName: "third-party-licenses.md" },
    rolldownOptions: {
      output: {
        comments: { legal: true },
        banner: `/*! CoFiber website code. ${site.copyright} See /third-party-licenses.md for bundled dependencies. */`,
      },
    },
  },
  // Set base to "/" for custom domain GitHub Pages deployment (co-fiber.com)
  // Change to "/repo-name/" if deploying to a GitHub Pages subdirectory
  base: "/",
});
