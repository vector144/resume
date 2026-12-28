# App Premium Kaise Dikhe — Design System Guide

Comment DESIGN wala DM asset. By @vector.devv.
Format @freddie.builds ki reel/guide se inspired hai, apni wording me likha hai.

## Asli problem

App sasti isliye dikhti hai kyunki har screen alag se design hui hai.
Mehngi dikhne wali apps ek **system** se banti hain: spacing, font, colour, button — sab pehle fix, phir har screen wahi pieces use karti hai.
Teen moves hain: system banao, app fast feel karwao, basics copy karo.

## Move 0 — Pehle achha kaam dekho

- **Swipe file banao:** jo screen dekh ke ruko, screenshot ek folder me daalo — onboarding, paywall, empty state, settings, loading. Single screen nahi, poora flow save karo.
- Real apps ke flows dekhne ke liye: Mobbin ([mobbin.com](https://mobbin.com)), Page Flows ([pageflows.com](https://pageflows.com)).
- **Jo kaam karta hai wahi copy karo.** Settings page naya invent karne ke number nahi milte. Badi companies apne design systems free publish karti hain:
  - Apple Human Interface Guidelines — [developer.apple.com/design/human-interface-guidelines](https://developer.apple.com/design/human-interface-guidelines)
  - Apple Design Resources (Figma/Sketch UI kits) — [developer.apple.com/design/resources](https://developer.apple.com/design/resources)
  - Material 3 (Google) — [m3.material.io](https://m3.material.io)
  - Radix Themes/Colors — [radix-ui.com](https://radix-ui.com)
  - shadcn/ui — [ui.shadcn.com](https://ui.shadcn.com)
  - Polaris (Shopify) — [shopify.dev](https://shopify.dev)
  - Primer (GitHub) — [primer.style](https://primer.style)
  - Carbon (IBM) — [carbondesignsystem.com](https://carbondesignsystem.com)
  - Geist (Vercel) — [vercel.com/geist](https://vercel.com/geist)

## Move 1 — System banao, one-off screens nahi

1. **Spacing ek scale pe:** 4, 8, 12, 16, 24, 32, 48 — iske bahar kuch nahi. Group ke andar ka gap, groups ke beech ke gap se chhota rakho, taaki bina padhe samajh aaye kya saath hai.
2. **Type ramp, font sizes nahi:** 5–6 named styles (title, heading, body, caption) fix karo, haath se size kabhi mat likho. Hierarchy pehle weight aur colour se, size baad me. Do weights kaafi hain.
3. **Colour ka naam kaam se:** background, surface, text, text-secondary, accent, error — screen pe "blue-500" kabhi nahi. Accent sirf main action ke liye. Body text ka contrast background se kam se kam 4.5:1.
4. **Corners nest karo:** card ke andar card hai to inner radius = outer radius minus beech ki padding. Ek-do radius aur ek shadow (ya none) fix karo.
5. **System ko ek file me likho** aur coding agent ko screen banane se pehle wahi file padhao. Neeche ready template hai.

## Move 2 — App fast feel honi chahiye

1. **Tap ka jawab turant:** button dabte hi screen badlo, server ka kaam background me. Fail ho to wapas lao aur bata do. Ise optimistic UI kehte hain.
2. **Skeleton, spinner nahi:** layout pata hai to grey blocks se shape dikhao, user padhna shuru kar deta hai. Loader dikhane se pehle ek pal ruko, taaki fast load pe flash na ho.
3. **Ek curve, ek timing:** har transition same animation, same duration. Kuch pop nahi, kuch jump nahi.
4. **Finger jeetna chahiye:** animation beech me rok sakte ho — sheet swipe karke mann badla to wo finger ke saath wapas aaye. Reduce Motion on hai to fade karo.
5. **Haptics kam aur sahi jagah:** success pe halka sa tap feel. Sab kuch buzz karega to kuch bhi special nahi lagega.

## Move 3 — Basics pe experiment mat karo

1. Category ki top apps jaise navigation, layout, button ki jagah rakho. User pehle se wo pattern jaanta hai. Apni originality sirf us ek cheez pe lagao jo sirf tumhari app karti hai.
2. **Platform ke apne pieces use karo:** tab bar, sheet, back button, share sheet, date picker. Accessibility, dark mode aur sahi motion free me milta hai.
3. **Har tap target bada:** kam se kam 44x44 points, icon chhota dikhe to bhi. Main action screen ke neeche, thumb ke paas.
4. **Ek screen, ek main action:** ek filled button, baaki sab quiet. Zyada options = slow decision.

## Phir system ko chhedo mat

- **Empty state kabhi khaali nahi:** list me kuch nahi hai to batao aage kya karna hai, example dikhao, ya kahin useful bhejo. "No results" wali screen user ko bhagati hai.
- System ek baar finesse karke chhod do, har nayi app me wahi use karo.
- Jo component barely use hota hai, hata do. Kam cheezein = mehngi feeling.

## Ready file — ye Claude/agent ko do

Apne project me `DESIGN.md` naam se save karo, brackets bharo, aur agent ko bolo: "Screen banane se pehle ye file padho."

```markdown
# Design system

Screen banane ya badalne se pehle ye file padho. Har screen inhi pieces
se banegi. Is file me jo colour, size, radius ya animation nahi hai,
wo mat add karo. Kuch missing hai to ruk ke mujhse pucho.

## Starting point
Platform ke standard patterns use karo: navigation, tab bar, sheet,
controls. Sirf wahi badlo jo yahan likha hai.

## Type
Ek typeface: [naam, ya "system font"]
Named styles: [title 34, heading 22, body 17, caption 13]
Iske bahar koi size nahi. Do weights: [regular, semibold]
Hierarchy pehle weight aur colour se, size sabse baad me.

## Spacing
Ek scale: [4, 8, 12, 16, 24, 32, 48]. Har gap yahi use karega.
Group ke andar ka gap, groups ke beech ke gap se hamesha chhota.
Screen edge padding: [16 ya 20]

## Colour
Har colour ka naam uske kaam se. Screen pe raw colour value kabhi nahi.
background: [ ]
surface (cards, sheets): [ ]
text: [ ]
text-secondary: [ ]
accent (sirf main action): [ ]
error: [ ]
Har ek ka light aur dark value do.
Body text ka contrast background se kam se kam 4.5:1, check karo.

## Shape
Corner radius: [cards 12, buttons full pill]
Rounded shape ke andar rounded shape hai to inner radius =
outer radius minus beech ki padding.
Ek shadow, ya none: [ ]

## Buttons
Primary: [filled, accent colour, screen ke neeche full width]
Secondary: [outlined ya plain text]
Ek screen pe ek hi primary button.
Har tappable cheez kam se kam 44x44 points.

## Motion
Har transition ke liye ek curve, ek duration: [spring, ~300ms]
Har tap ka jawab turant, kaam background me.
Result pehle dikhao, fail ho to wapas lao aur batao.
Known layout ke liye skeleton, spinner nahi.
Kuch pop nahi, kuch jump nahi. Animation beech me ruk sakti hai.
Reduce Motion on hai to fade karo.

## Empty states
Koi screen khaali nahi dikhegi. Har list ka empty state batayega
aage kya karna hai.

## Screen dikhane se pehle check
- Har value is file se aayi hai.
- Layout category ki top apps jaisa hai.
- Kuch bhi "just in case" nahi hai. Barely used hai to hatao.
```

## Audit prompt — apni app check karwao

Claude/ChatGPT me screenshots ya code ke saath paste karo:

```
Meri app ka design neeche wale checks pe audit karo. Screenshots, code,
ya dono dunga. Kuch nahi diya to pehle meri 5 sabse zyada use hone
wali screens ke screenshots mango.

Checks order me karo. Har ek pe pass/fail bolo, fail hai to screen aur
element dikhao, aur exact fix do. Redesign mat karo, naye features
mat suggest karo.

1. Spacing: har gap ek scale pe hai (4, 8, 12, 16, 24, 32).
   Group ke andar ka gap, groups ke beech se chhota hai.
2. Type: zyada se zyada 5-6 named sizes, 2 weights.
   Hierarchy weight aur colour se hai, size se nahi.
3. Colour: naam kaam se hain (background, surface, text,
   text-secondary, accent, error). Accent sirf main action pe.
   Body text contrast kam se kam 4.5:1.
4. Shape: ek-do corner radius. Nested corners = outer minus padding.
   Ek shadow ya none.
5. Buttons: ek screen pe ek filled primary button. Har tappable
   cheez kam se kam 44x44 points.
6. Speed: har tap pe screen turant badalti hai. Known layout pe
   skeleton hai, spinner nahi.
7. Motion: ek curve, ek duration har jagah. Kuch pop/jump nahi.
   Animation interrupt ho sakti hai. Reduce Motion respect hota hai.
8. Platform: navigation, sheet, picker, share system ke apne
   components hain, category ki top apps jaise layout me.
9. Empty states: koi screen khaali nahi dikhti.
10. Fluff: screen pe jo barely used lagta hai list karo,
    pehle kya hataoge aur kyun.

End me wo 3 fixes batao jinse sabse zyada farak padega, order me,
aur ruk jao. Main bolunga kaun se karne hain.
```

Aise real dev hacks ke liye follow karo @vector.devv
