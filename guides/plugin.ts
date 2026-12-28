import type { Plugin } from "vite";
import { GUIDES_DIR, PAGES } from "./page";

/**
 * Turns guides/content/*.md into plain HTML files next to the portfolio
 * (dist/promote.html is served at /promote). The React app is not involved.
 */
export function guidePages(): Plugin {
  return {
    name: "guide-pages",
    configureServer(server) {
      server.watcher.add(GUIDES_DIR);
      server.watcher.on("change", (file) => {
        if (/\.(md|css|js)$/.test(file) && file.startsWith(GUIDES_DIR)) {
          server.ws.send({ type: "full-reload" });
        }
      });
      server.middlewares.use((req, res, next) => {
        const slug = (req.url ?? "").split("?")[0].replace(/^\/|\/$/g, "");
        if (!Object.hasOwn(PAGES, slug)) return next();
        res.setHeader("Content-Type", "text/html; charset=utf-8");
        res.end(PAGES[slug]());
      });
    },
    generateBundle() {
      for (const [slug, render] of Object.entries(PAGES)) {
        this.emitFile({ type: "asset", fileName: `${slug}.html`, source: render() });
      }
    },
  };
}
