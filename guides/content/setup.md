# Viral Hooks Skill Setup — Claude tumhare hooks likhega

Comment SETUP wala DM asset. By @vector.devv.
Format @leogrundstrom ki reel/guide se inspired hai, apni wording me likha hai.
Skill: viral-hooks (free) — https://github.com/vyralcontent/content-skills

## Ye hai kya

Ek free Claude skill jo viral hooks likhti hai.
Banane walon ke hisaab se 200,000 se zyada viral TikToks, Reels aur Shorts study karke hook formulas isme daale gaye hain.
Topic do, 10 hooks milte hain — kya bolna hai, pehle frame me kya dikhana hai, screen pe text kya hoga.
Aur ye tumhari apni purani reels ke views se seekh bhi sakti hai ki tumhare kaun se hooks chalte hain.

**Catch pehle:** Skill free hai, lekin Claude Code ke liye **paid Claude plan** chahiye. Install ke liye computer pe Node.js bhi chahiye.

## Step 1 — Skill install karo

1. Claude Code install karo (paid plan chahiye).
   Mac/Linux terminal me:
   ```
   curl -fsSL https://claude.ai/install.sh | bash
   ```
   Windows PowerShell me:
   ```
   irm https://claude.ai/install.ps1 | iex
   ```
2. Pehle se hai to update karo:
   ```
   claude update
   ```
3. Skill install karo (Node.js chahiye):
   ```
   npx skills add vyralcontent/content-skills --skill viral-hooks --agent claude-code -g
   ```
4. Hooks ke liye ek folder banao, wahan `claude` start karo. `/status` se model check karo, Opus nahi hai to `/model opus` type karo.

## Step 2 — Pehle hooks lo

Brackets bhar ke ye bhejo:

```
Use the viral-hooks skill. Write me 10 hooks for a [Reel / Short / TikTok]
about [tumhara topic]. My viewers are [audience kaun hai]. For each one
give me what I say, what the first frame shows and the text on screen.
```

Koi hook flop hua tha to ye wala use karo:

```
Use the viral-hooks skill. This hook of mine flopped with [views] views:
"[apna hook paste karo]". Tell me in one short sentence why people
scrolled past it, and rewrite it 3 ways. Keep every fact and add none.
```

## Step 3 — Apni reels se sikhao (asli kamaal yahi hai)

1. Hooks folder me `my-reels.csv` file banao. Har posted video ki ek row: date, views, aur pehli line jo boli thi.
   ```
   posted,views,hook
   2026-12-21,33767,"Google Play ke 12 testers kaise mile, free me"
   2026-12-24,1122,"App achhi hai phir bhi downloads zero, screenshots fix karo"
   ```
2. Phir ye bhejo:
   ```
   Use the viral-hooks skill. my-reels.csv has the hook and the views of
   every reel I have posted so far. Work out which of my hooks win and
   which flop, and why, then save what you learned to
   my-winning-hooks.md so you use it every time you write hooks for me.
   Keep it to the 5 or 6 rules my own numbers really show, each with its
   best and worst example and their views. Then write me 5 hooks for a
   reel about [tumhara topic].
   ```
3. Usi folder me `CLAUDE.md` file me ye line daal do, taaki Claude har baar tumhare rules padhe:
   ```
   Before writing, rewriting or critiquing any hook, read
   my-winning-hooks.md and follow it. Where it conflicts with the
   viral-hooks skill, my-winning-hooks.md wins.
   ```
4. Kuch hafto baad nayi reels `new-reels.csv` me daal ke ye bhejo:
   ```
   Use the viral-hooks skill. I posted more reels since then:
   new-reels.csv has their hooks and views. Check your rules in
   my-winning-hooks.md against these new numbers, fix every rule that
   turned out wrong, add what is new, and say in a short list what you
   changed and which numbers made you change it.
   ```

## Dhyaan rakhna

- Ye hook better karega, viral ki guarantee nahi hai. Topic aur pehle 3 second ka visual ab bhi tumhara kaam hai.
- Rules tumhare apne numbers se bante hain, isliye CSV me sahi views daalna. Kam reels hain to rules bhi kamzor honge, jaise-jaise data badhega waise sudhrega.
- Skill free hai, Claude plan paid hai — ye reel me bhi bola tha.

## Optional — edit bhi Claude se

Original guide me kloudboard naam ka AI video editor bhi hai jo Claude se connect hota hai (captions, b-roll, music, render). Ye alag paid tool hai, hooks ke liye zaroori nahi. Chahiye to: https://kloudboard.com

Repo: https://github.com/vyralcontent/content-skills
Aise real dev hacks ke liye follow karo @vector.devv
