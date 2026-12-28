import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { GUIDES, INSTAGRAM_URL, SITE_URL, type Guide } from "./guides";
import { esc, renderMarkdown } from "./markdown";

export const GUIDES_DIR = fileURLToPath(new URL(".", import.meta.url));
const read = (file: string) => readFileSync(GUIDES_DIR + file, "utf8");

const INSTAGRAM_ICON =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></svg>';

interface Page {
  slug: string;
  lang: string;
  title: string;
  description: string;
  main: string;
}

// CSS and JS are inlined so a guide opens with a single request.
const layout = ({ slug, lang, title, description, main }: Page) => `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} | @vector.devv</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${SITE_URL}/${slug}">
<meta property="og:type" content="article">
<meta property="og:url" content="${SITE_URL}/${slug}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:site_name" content="@vector.devv">
<meta name="twitter:card" content="summary">
<meta name="theme-color" content="#000000">
<link rel="icon" type="image/x-icon" href="/favicon.ico">
<link rel="preload" href="/assets/fonts/anton-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
<style>${read("guide.css")}</style>
</head>
<body>
<header class="top"><div class="wrap">
<a class="brand" href="${INSTAGRAM_URL}" target="_blank" rel="noopener" translate="no"><span>@vector</span>.devv</a>
${slug === "guides" ? "" : '<a class="all" href="/guides">All guides</a>'}
</div></header>
<main class="wrap">
${main}</main>
<footer class="wrap">
<a class="follow" href="${INSTAGRAM_URL}" target="_blank" rel="noopener">${INSTAGRAM_ICON}<span>Follow @vector.devv on Instagram</span></a>
</footer>
<script>${read("copy.js")}</script>
</body>
</html>
`;

const guidePage = (guide: Guide) => {
  const { title, html } = renderMarkdown(read(`content/${guide.slug}.md`));
  return layout({ ...guide, title, main: `<article>\n${html}</article>\n` });
};

const indexPage = () =>
  layout({
    slug: "guides",
    lang: "en",
    title: "Guides",
    description: `${GUIDES.length} guides by @vector.devv`,
    main: `<h1>Guides</h1>
<ul class="list">
${GUIDES.map(
  (g) =>
    `<li><a href="/${g.slug}"><span class="what">${esc(g.description)}</span><span class="key">Comment <b>${g.keyword}</b></span></a></li>`
).join("\n")}
</ul>
`,
  });

/** Every page this folder adds to the site, keyed by URL path without the slash. */
export const PAGES: Record<string, () => string> = {
  guides: indexPage,
  ...Object.fromEntries(GUIDES.map((g) => [g.slug, () => guidePage(g)])),
};
