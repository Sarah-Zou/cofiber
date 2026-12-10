/* © 2026 CoFiber Inc. All rights reserved. */
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import site from "./package.json";

export default defineConfig({
  plugins: [react()],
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
