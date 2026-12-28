# Mailflare Setup Guide — hello@yourbrand.com, apne Cloudflare pe

Comment EMAIL wala DM asset. By @vector.devv.
Tool: Mailflare (open-source) — https://github.com/hieunc229/mailflare
Guide ka format @aiwithunnati ki reel/guide se inspired hai, steps repo ke hisaab se likhe hain.

## Ye hai kya

Mailflare tumhe apne domain pe custom email deta hai, jaise hello@yourbrand.com.
Ye tumhare apne Cloudflare account pe deploy hota hai, kisi aur ke server pe nahi.
Email ke saath calendar, public booking link aur file drive bhi milti hai.

## Pehle ye chahiye

1. Cloudflare account — https://dash.cloudflare.com
2. Apna domain (jaise yourbrand.com) jiska DNS Cloudflare pe ho.
   Domain GoDaddy/Namecheap/Hostinger se liya hai to Step 0 me DNS Cloudflare pe move karna hai. Domain wahi registered rahega.
3. Email bhejne ka tareeka: Resend account, ya Cloudflare ki Email Sending (Step 5).
4. 20–30 minute. Code nahi likhna hai.

## Step 0 — Domain Cloudflare pe nahi hai to

1. Cloudflare me **Add a domain** (Add site) karo, domain daalo, plan choose karo.
2. Cloudflare do **nameservers** dega, copy karo.
3. Jahan se domain liya tha wahan login karke Nameservers ko Cloudflare wale do se replace karo.
4. Cloudflare me domain **Active** hone ka wait karo — kuch minute, kabhi kuch ghante.
5. Dhyaan: domain aur Mailflare **same Cloudflare account** me hone chahiye.

## Step 1 — Cloudflare API token banao (CF_TOKEN)

Mailflare isi token se tumhare domain ka email setup karta hai.

1. Cloudflare dashboard: **Manage Account → Account API Tokens → Create Token**, custom token choose karo.
2. Apne domain ke liye policy banao (Specified Domains) in permissions ke saath:
   - DNS & Zones → DNS → Edit
   - DNS & Zones → Zone → Read
   - DNS & Zones → Zone Settings → Edit
   - Email & Messaging → Email Routing Rules → Edit
3. Agar mail Cloudflare se bhejna hai to dusri policy (Entire account):
   - Email & Messaging → Email Sending → Edit
4. Token banao aur **secret turant copy karo** — Cloudflare sirf ek baar dikhata hai.
   Sirf secret paste karna hai, token ID nahi, aur aage `Bearer` mat lagana.

## Step 2 — Mailflare deploy karo

1. Repo kholo: https://github.com/hieunc229/mailflare — wahan Deploy to Cloudflare button milega.
2. Cloudflare me login karke wahi account choose karo jisme domain hai.
3. App ka naam exactly `mailflare` rakho. **Rename mat karna**, warna email receive hona band ho jayega.
4. Variables/secrets mange to `CF_TOKEN` add karke Step 1 wala token paste karo.
5. Deploy start karo. Database, storage aur queues khud ban jayenge.

## Step 3 — Admin account banao

1. Deploy ke baad jo URL mile (jaise mailflare.your-name.workers.dev) use kholo.
2. Setup page na aaye to URL ke end me `/setup` lagao.
3. Mailflare settings check karke database taiyaar karega.
4. Strong password ke saath **admin account** banao — yahi tumhara login hai.

## Step 4 — Domain connect karo, pehla mailbox banao

1. Apna domain type karo (jaise yourbrand.com).
2. Mail receive karne ke liye **Cloudflare** choose karo. Email Routing aur DNS records Mailflare khud on kar dega.
3. Pehla address choose karo, jaise **hello@yourbrand.com**, aur finish karo.
4. Apni personal Gmail se test email bhejo — Mailflare inbox me dikhna chahiye.

**Warning:** Domain pe pehle se Google/Zoho jaisa email chal raha hai to Mailflare MX records replace karne se pehle puchega. Confirm kiya to **purana provider us domain ka mail lena band kar dega**.

## Step 5 — Email bhejna on karo

Receive ho raha hai. Reply/send ke liye ek choose karo:

### Option A — Resend
1. https://resend.com pe signup karke **full-access** API key banao.
2. Mailflare me **Admin → Domains**, apna domain expand karo.
3. **Setup sending email** me Resend on karo, key paste karke **Setup** dabao.
4. Kuch minute baad **Check status** dabao, verified hona chahiye.

### Option B — Cloudflare Email Sending
1. Cloudflare me **Compute → Email Service → Email Sending → Onboard domain**, prompts follow karo.
2. Token me **Email Sending** permission honi chahiye (Step 1).
3. Mailflare me **Admin → Domains** se DKIM & DMARC setup karo.

Test: Step 4 wale test email ka reply karo. Gmail pe pahuncha to done.

## Aur kya milta hai

- **Zyada addresses:** support@, sales@, naam@ — admin area se banao, personal ya team ke saath shared, sab ek inbox me. Routing rules se mail store/forward/reject/sort bhi hota hai.
- **Calendar:** repeating events, time zones, attendees ko tumhare domain se invitation jata hai.
- **Booking link:** ek public link bio/signature me lagao, log khaali slot book karenge.
- **Drive:** files upload karke clients ke saath share karo, sab tumhare Cloudflare storage me.
- **AI assistant:** mailbox settings se on karo — mail search, reply draft, events. Draft tumhare review ke bina send nahi hota.
- **Gmail se shift:** purana mail IMAP, Gmail Takeout export, ya .eml/.mbox file se import hota hai.

## Claude Code / Cursor se install karna hai to

Repo ke README me agent prompt diya hai. Agent ko Cloudflare account ID aur do API tokens (deploy token + CF_TOKEN) secret input se dena, public chat me kabhi paste mat karna. Worker ka naam exactly "mailflare" rakhna hai, aur database migration /setup page khud karta hai.

## Atke to ye check karo

- **Error 9109 Invalid access token:** CF_TOKEN alag token hai, Deploy button wala nahi. Secret paste kiya hai, ID nahi? Aage Bearer to nahi? Variable badla to redeploy kiya?
- **Error 2008 / MX records wala error:** Domain ka mail pehle se kisi aur provider pe hai. Ek domain ka mail ek hi service le sakti hai. Token me DNS Edit permission chahiye.
- **Error 10000 Email Routing:** Token permissions adhoori hain — DNS Edit, Zone Read, Zone Settings Edit, Email Routing Rules Edit check karo.
- **Email aa nahi raha:** App ka naam exactly `mailflare` hai? Email Routing on hai? Mailbox ka routing rule mailflare Worker pe point karta hai? Domain aur Mailflare same account me hain?
- **Domain GoDaddy/Namecheap pe hai:** Chalega, sirf nameservers Cloudflare pe switch karo (Step 0).

Repo: https://github.com/hieunc229/mailflare
Aise real dev hacks ke liye follow karo @vector.devv
