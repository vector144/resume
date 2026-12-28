import MarkdownIt from "markdown-it";

type Token = ReturnType<MarkdownIt["parse"]>[number];

const md = new MarkdownIt({ html: false, linkify: true, breaks: true });

// Only full https:// URLs become links on their own. Example text such as
// hello@yourbrand.com or CLAUDE.md must stay plain text.
md.linkify.set({ fuzzyLink: false, fuzzyEmail: false, fuzzyIP: false });

const esc = md.utils.escapeHtml;

const ARROW =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';

const copyButton = `<button type="button" class="copy" data-copy>Copy</button>`;

/** Inline code that is typed somewhere, as opposed to a file or option name. */
const isCommand = (code: string) => /^(\/[a-z]|npx |claude$)/.test(code);

/** Lets long URLs wrap after a slash instead of in the middle of a word. */
const urlText = (url: string) => esc(url).replace(/([^/:])\/(?=.)/g, "$1/<wbr>");

const isBreak = (t?: Token) => t?.type === "softbreak" || t?.type === "hardbreak";

/**
 * Per line of text:
 * - a bare URL at the end of the line becomes a full-width button
 * - a line that is only `code` becomes a command box with a copy button
 */
md.core.ruler.push("guide_lines", (state) => {
  for (const block of state.tokens) {
    if (block.type !== "inline" || !block.children) continue;
    const lines: { tokens: Token[]; isBox: boolean }[] = [{ tokens: [], isBox: false }];
    for (const t of block.children) {
      if (isBreak(t)) lines.push({ tokens: [], isBox: false });
      else lines[lines.length - 1].tokens.push(t);
    }

    for (const line of lines) {
      const visible = line.tokens.filter((t) => t.type !== "text" || t.content.trim());
      if (visible.length === 1 && visible[0].type === "code_inline") {
        visible[0].type = "command_box";
        line.tokens = visible;
        line.isBox = true;
        continue;
      }
      const [open, , close] = visible.slice(-3);
      if (close?.type === "link_close" && open.type === "link_open" && open.markup === "linkify") {
        open.attrJoin("class", "link-btn");
        line.isBox = visible.length === 3;
      }
    }

    // Boxes are display:block/flex already, so a <br> next to one would add a gap.
    block.children = lines.flatMap((line, i) => {
      const prev = lines[i - 1];
      const endsWithBox = (l: typeof line) =>
        l.isBox || l.tokens.some((t) => t.type === "link_open" && t.attrGet("class") === "link-btn");
      if (!prev || endsWithBox(prev) || line.isBox) return line.tokens;
      return [new state.Token("softbreak", "br", 0), ...line.tokens];
    });
  }
});

md.renderer.rules.link_open = (tokens, i, options, _env, self) => {
  const t = tokens[i];
  if (!t.attrGet("href")?.startsWith("mailto:")) {
    t.attrSet("target", "_blank");
    t.attrSet("rel", "noopener");
  }
  const isButton = t.attrGet("class") === "link-btn";
  return self.renderToken(tokens, i, options) + (isButton ? "<span>" : "");
};

md.renderer.rules.link_close = (tokens, i) => {
  let open = i;
  while (tokens[open].type !== "link_open") open--;
  return tokens[open].attrGet("class") === "link-btn" ? `</span>${ARROW}</a>` : "</a>";
};

md.renderer.rules.text = (tokens, i) =>
  tokens[i - 1]?.type === "link_open" ? urlText(tokens[i].content) : esc(tokens[i].content);

md.renderer.rules.code_inline = (tokens, i) => {
  const code = tokens[i].content;
  return isCommand(code)
    ? `<button type="button" class="code-copy" data-copy title="Copy"><code translate="no">${esc(code)}</code></button>`
    : `<code translate="no">${esc(code)}</code>`;
};

/** One-line command with its copy button on the right. */
const commandBox = (html: string) =>
  `<span class="cmd"><code translate="no" data-copy-source>${html}</code>${copyButton}</span>`;

md.renderer.rules.command_box = (tokens, i) =>
  commandBox(
    esc(tokens[i].content).replace(
      /https:\/\/\S+/g,
      (url) => `<a href="${url}" target="_blank" rel="noopener">${urlText(url)}</a>`
    )
  );

md.renderer.rules.fence = (tokens, i) => {
  const code = tokens[i].content.replace(/\n$/, "");
  if (!code.includes("\n")) return `<p>${commandBox(esc(code))}</p>\n`;
  // Text lined up in columns breaks when wrapped, so let it scroll sideways instead.
  const columns = / {3,}\S/.test(code.replace(/^ +/gm, "")) ? " columns" : "";
  return `<div class="block"><div class="block-bar">${copyButton}</div><pre class="${`code${columns}`}" tabindex="0"><code translate="no" data-copy-source>${esc(code)}</code></pre></div>\n`;
};

// Quotes in the guides are messages to send to Claude.
md.renderer.rules.blockquote_open = () => `<div class="cmd say"><blockquote data-copy-source>`;
md.renderer.rules.blockquote_close = () => `</blockquote>${copyButton}</div>\n`;

export function renderMarkdown(source: string): { title: string; html: string } {
  const title = /^# (.+)$/m.exec(source)?.[1];
  if (!title) throw new Error("Guide has no '# Title' line");
  return { title, html: md.render(source) };
}

export { esc };
