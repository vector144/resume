# 25 Free Claude Code Plugins

Comment CLAUDE wala DM asset. By @vector.devv.
Har plugin ka kaam, install command aur GitHub link 27 December 2026 ko check kiya gaya.
PDF version bhi hai: Drive me "25 Claude Code Plugins.pdf"

## Install kaise karein

1. Claude Code kholo.
2. Command copy karke bhejo. Do lines hon to ek-ek karke, upar wali pehle.
3. Claude Code restart karo, phir plugin use karo.

"Marketplace not found" aaye to official plugins ke liye pehle ye chalao:
`/plugin marketplace add anthropics/claude-plugins-official`

## Pehle ye padh lo

- Plugin tumhare computer par code chala sakta hai. Install se pehle uska GitHub page dekh lo.
- Sab 25 ek saath mat daalo. 2-3 se shuru karo, zyada plugins se Claude ka context bharta hai.
- Plugins free hain. Claude Code ka plan/usage alag hai, kuch plugins ki extra services paid hain.
- Naye ho to in 3 se shuru karo: Claude Code Setup (5), Frontend Design (6), CC Safety Net (25).

## Reel wale 5

1. **Ponytail** — Claude se kam aur seedha code likhwata hai, tokens bachte hain.
   `/plugin marketplace add DietrichGebert/ponytail`
   `/plugin install ponytail@ponytail`
   https://github.com/DietrichGebert/ponytail
2. **Unslop** — AI jaisi dikhne wali website ko designed look deta hai. Share karo to @heydamir ko credit do.
   `/plugin marketplace add heydamir/unslop`
   `/plugin install unslop@heydamir`
   https://github.com/heydamir/unslop
3. **Elephant-Goldfish Model** (Google) — code se pehle plan, phir naya agent bina purani baat jaane plan ki galtiyan dhundhta hai. Shuru: `/egm`
   `/plugin marketplace add google/elephant-goldfish-model`
   `/plugin install egm@egm`
   https://github.com/google/elephant-goldfish-model
4. **Agent Reach** — Claude ko Reddit, YouTube, X, GitHub padhne deta hai. Sirf padhta hai, post nahi karta. Kuch platforms tumhara login use karte hain.
   Claude ko ye message bhejo:
   `Install Agent Reach: https://raw.githubusercontent.com/Panniantong/Agent-Reach/main/docs/install.md`
   https://github.com/Panniantong/Agent-Reach
5. **Claude Code Setup** (Official) — project padhkar hooks, skills, MCP servers, subagents suggest karta hai. Sirf suggestions, khud kuch badalta nahi.
   `/plugin install claude-code-setup@claude-plugins-official`

## Anthropic ke official

6. **Frontend Design** — screens ko generic AI look se bachata hai.
   `/plugin install frontend-design@claude-plugins-official`
7. **Feature Dev** — naya feature 7 steps me. Command: `/feature-dev`
   `/plugin install feature-dev@claude-plugins-official`
8. **Code Review** — kai agents pull request check karte hain. GitHub CLI (gh) login chahiye.
   `/plugin install code-review@claude-plugins-official`
9. **Code Simplifier** — uljha code saaf karta hai, kaam wahi rehta hai.
   `/plugin install code-simplifier@claude-plugins-official`
10. **Commit Commands** — commit, push, PR ek command me. PR ke liye gh chahiye.
    `/plugin install commit-commands@claude-plugins-official`
11. **Security Guidance** — khuli API key, injection jaisi galtiyan pakadta hai. Python 3.8+ chahiye.
    `/plugin install security-guidance@claude-plugins-official`
12. **CLAUDE.md Management** — CLAUDE.md check/update. Session end pe: `/revise-claude-md`
    `/plugin install claude-md-management@claude-plugins-official`
13. **Skill Creator** — apni Claude skill banao, sudharo, test karo.
    `/plugin install skill-creator@claude-plugins-official`
14. **Hookify** — simple bhasha me rule likho. Command: `/hookify`
    `/plugin install hookify@claude-plugins-official`
15. **Session Report** — tokens kahan kharch hue, HTML report. Node.js chahiye.
    `/plugin install session-report@claude-plugins-official`

Official folder: https://github.com/anthropics/claude-plugins-official

## Community ke popular

16. **Superpowers** — brainstorming, plan, test pehle, phir code aur review.
    `/plugin install superpowers@claude-plugins-official`
    https://github.com/obra/superpowers
17. **Claude-Mem** — sessions ke beech yaaddasht. Analytics default ON hai, band karo: `npx claude-mem telemetry disable`
    `/plugin marketplace add thedotmack/claude-mem`
    `/plugin install claude-mem@thedotmack`
18. **last30days** — pichhle 30 din me Reddit, X, YouTube, HN par topic pe kya bola gaya.
    `/plugin marketplace add mvanhorn/last30days-skill`
    `/plugin install last30days@last30days-skill`
19. **Marketing Skills** — copywriting, SEO, ads, analytics skills. Kuch partner tools paid hain.
    `/plugin marketplace add coreyhaines31/marketingskills`
    `/plugin install marketing-skills@marketingskills`
20. **i-have-adhd** — lambe jawab chhote: pehle kaam ki baat, phir steps.
    `/plugin marketplace add ayghri/i-have-adhd`
    `/plugin install i-have-adhd@i-have-adhd`
21. **Context7** — libraries ki latest documentation, purana code nahi likhega.
    `/plugin install context7@claude-plugins-official`
22. **Playwright** (Microsoft) — Claude browser khol ke website test karta hai, screenshot leta hai. Node.js chahiye.
    `/plugin install playwright@claude-plugins-official`
23. **Scroll Craft** — scroll pe chalne wali premium animated websites. Node 18+ chahiye.
    `/plugin marketplace add nateherkai/scroll-craft`
    `/plugin install nateherk-design@nateherk`
24. **Designlang** — kisi website ke colours, fonts, spacing nikaal ke deta hai. Node 20+ chahiye. Idea lo, copy mat karo.
    `/plugin marketplace add Manavarya09/design-extract`
    `/plugin install designlang@designlang`
25. **CC Safety Net** — rm -rf, git push --force jaise khatarnaak commands rokta hai. Node 22+ chahiye. Terminal me chalao, Claude Code ke andar nahi:
    `npx -y cc-safety-net@latest install --claude-code`
    https://github.com/kenryu42/cc-safety-net

Ye list Anthropic ne nahi banayi aur na sponsor ki hai. "Official" matlab plugin Anthropic ke apne GitHub folder me hai. Commands badal sakte hain, na chale to GitHub link dekho.

Aise real dev hacks ke liye follow karo @vector.devv
