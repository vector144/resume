# 10 Website Motion Effects — Ready Prompt

Comment MOTION wala DM asset. By @vector.devv.
Format @arshan.adili ki reel/doc se inspired hai, prompt apni wording me hai.

## Problem

AI se bani websites sab ek jaisi dikhti hain: beech me bada heading, teen feature card, footer.
Premium sites ko alag banate hain chhote, sahi jagah lage motion effects.
AI ye khud nahi lagata. Bolna padta hai.

## 10 effects

1. **Text scramble** — headline random characters me ghum ke apni jagah settle hota hai.
2. **Magnetic buttons** — button cursor ki taraf kheechta hai, phir wapas snap hota hai.
3. **Magnifier** — product photo pe gol lens cursor ke saath chalta hai, neeche ka detail zoom dikhata hai.
4. **Turning product** — scroll karte hi product ghoomta hai, har angle dikhta hai.
5. **Stacking cards** — cards upar chipak ke ek ke upar ek stack hote hain scroll pe.
6. **Sideways scroll** — ek section neeche scroll karne pe side me chalta hai, gallery jaisa.
7. **Light-up words** — paragraph faded shuru hota hai, scroll pe har shabd ek-ek karke roshan hota hai.
8. **Drag canvas** — images ka grid jise click karke kisi bhi direction me drag karo, momentum ke saath.
9. **Speed marquee** — text ki chalti line scroll se tez hoti hai aur direction badalti hai.
10. **Smooth page transitions** (bonus) — page hard-cut ki jagah fade/morph hoke badalta hai.

**Rule:** Saare 10 ek page pe mat lagao. Sahi 3–5 chuno. Zyada effects = slow aur sasta lagega.

## Ready prompt — Claude Code / Cursor me paste karo

Website project khula rakho, phir ye bhejo:

```
Tum ek senior creative developer ho jo premium marketing websites
banata hai.

Meri website me motion effects lagane hain, lekin sirf wahan jahan
har effect page ko sach me better banaye. AI se bani websites sab
ek jaisi dikhti hain — beech me heading, teen feature card, footer.
Chhote, sahi jagah lage effects site ko mehngi aur yaadgar banate
hain. Zyada effects use sasta aur slow bana dete hain.

Goal: site haath se bani hui premium lage, lekin fast rahe, phone
pe chale, aur sabke liye usable rahe.

STEP 1 — Pehle meri site dekho
Mujhe batao: framework kaun sa hai (Next.js, Astro, Vite, plain
HTML, Framer), styling setup kya hai, kaun si animation libraries
pehle se hain, aur saare pages/sections ki list do.

STEP 2 — Sahi effects chuno
Neeche ke 10 effects me se har ek ke liye batao wo meri site pe
kahan fit hoga, ya fit nahi hoga to kyun:
1. Text scramble — headline scramble hoke settle ho
2. Magnetic buttons — main button cursor ki taraf kheeche
3. Magnifier — product images pe cursor ke saath lens
4. Turning product — scroll pe product ghoome
5. Stacking cards — scroll pe cards stack hon
6. Sideways scroll — ek section horizontal chale
7. Light-up words — key paragraph shabd-dar-shabd roshan ho
8. Drag canvas — gallery drag karne wala canvas bane
9. Speed marquee — marquee scroll se tez/direction badle
10. Page transitions — pages smooth badlein

Inme se best 3 se 5 chuno. Saare 10 ek page pe mat lagana.

STEP 3 — Phir banao
- Jo libraries pehle se hain wahi use karo. Kuch nahi hai to GSAP
  with ScrollTrigger, React hai to Motion, aur smooth scroll ke
  liye Lenis sirf zaroorat ho to.
- Sirf transform aur opacity animate karo, taaki smooth rahe.
- prefers-reduced-motion ka respect karo: un users ko calm static
  version dikhao.
- Cursor wale effects (magnetic button, magnifier) touch devices
  pe band rakho.
- Har effect phone pe chale, ya uska simple mobile fallback ho.
- Koi effect content ko search engine ya screen reader se na
  chhupaye. Asli text HTML me rehna chahiye.

RULES
- Har effect apni chhoti file/component me rakho, taaki main use
  aasani se hata sakun.
- Mera content, colours aur layout mat badlo, effect ke liye jitna
  zaroori hai usse zyada nahi.
- Main approve karun ki kaun sa effect kahan lagega, usse pehle
  code mat badlo.

OUTPUT ME YE DO
1. Chune hue effects, har ek kahan lagega aur kyun.
2. Jo effects chhode, wo kyun chhode.
3. Har effect ka code.
4. Test checklist: desktop, phone, reduced motion, page speed
   (layout shift nahi, scroll jank nahi).

Site aisi lage jaise designer ne mahina lagaya ho, AI ne minute me
na banayi ho.
```

## Lagane ke baad check karo

- Phone pe khol ke dekho — cursor wale effects band hain, scroll atak nahi raha.
- Page speed check karo — effects ke baad site slow hui to ek-do hata do.
- Reduced motion on karke dekho — site shaant dikhni chahiye, tooti nahi.

Aise real dev hacks ke liye follow karo @vector.devv
