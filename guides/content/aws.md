# AWS AMPLIFY $0 SETUP GUIDE — comment AWS DM asset

Copy-paste ready. Checked 26 Dec 2026 against AWS docs.

Hey! Reel me bola gaya AWS Amplify setup guide ye raha 👇

## KYA MILTA HAI (Basic plan, $0/month)

- Hosting + deploy: GitHub connect karo, framework auto-detect hota hai
- Managed PostgreSQL database, sign-in/auth aur Data API built-in
- Up to 25 apps (har app ke 2 environments)
- Up to 2 backends, har backend ko 100 BCU-hours/month backend compute
- Database storage: account ke liye up to 2 GB-months (har branch up to 1 GB-month)
- 100 GB data transfer + 1 million CDN requests / month
- Hosting compute (builds included): 5 vCPU-hours, 400 GB-hours memory

## SETUP — 5 STEPS

1. AWS account banao / login karo, Amplify console kholo.
2. New app banao aur apna GitHub repo connect karo.
3. Framework auto-detect hone do, build settings confirm karke deploy karo.
4. Backend add karo — Postgres database + auth/Data API wahi se enable hota hai.
5. Deploy ke baad live URL milega. Env variables chahiye toh app settings me add karke redeploy karo.

## 3 CATCHES — YE ZAROOR PADHNA

1. Limit khatam = pause, Amplify ka bill nahi. 100 GB transfer ya 1M requests cross hue toh site us month ke reset tak serving rok degi. Production app ke liye ye risk hai.
2. "Bill nahi aayega" sirf Amplify ke liye hai. Amplify se connected dusri AWS services (jaise Route 53 domain, CloudWatch Logs) alag se bill ho sakti hain — jo service on karo, uski pricing pehle check karo.
3. Backend 7 din unused raha toh pause ho sakta hai, phir use/wake karne pe wapas chalta hai. Demo/prototype ke liye fine, hamesha-on app ke liye dhyaan rakho.

## KISKE LIYE BEST HAI

Prototype, MVP, portfolio, side project — jahan Vercel + Supabase ka alag-alag setup jhanjhat lagta hai.
Heavy production traffic ke liye pehle Pro ($20/month) ke limits compare kar lo.

## OFFICIAL SOURCE (limits change ho sakte hain, yahi final hai)

Pricing: https://docs.aws.amazon.com/amplify/latest/userguide/pricing.html

Koi step atke toh reply karna, aur aise real dev hacks ke liye @vector.devv follow kar lo 🙌
