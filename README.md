# MAN JAOOO 💗 — For Akankshuuu (Cutuuu)

A wholesome, cute, caring little website. **No login** — she just opens the
link and everything works. A companion (**Cutuuu Saathi 🧸**) stays on screen
at all times (bottom-right) with preloaded caring answers for common
problems: cold, cough, fever, uneasiness/breathing, headache, stomach ache,
period cramps, tiredness, sadness, anger, anxiety, hunger, and more.

## What's inside
- 6 chapters: Surprise → Confession → Sorry Room (5 cards) → Special
  (compliments + reasons) → **Aaram Corner** (mood check, care checklist,
  water counter — saved on her phone) → Last Thing (letter + virtual hug)
- Nickname tapper, soft WebAudio music, floating hearts — no heavy files
- Companion chatbot: preloaded answers work instantly, even offline.
  Anything else goes to Gemini through `/api/chat` when deployed on Vercel.

## Access / deployment
**Option A — Vercel (recommended, enables Gemini):**
1. vercel.com → Add New → Project → import `viratsingh862008-blip/Cutuuu`
2. Framework preset: **Other** (no build command, output = root)
3. Add environment variable `GEMINI_API_KEY` (see below), then Deploy
4. Share the `*.vercel.app` link — no login for her, ever.

**Option B — GitHub Pages (preloaded answers only):**
Repo → Settings → Pages → Deploy from branch `main`, folder `/ (root)`.
Link: `https://viratsingh862008-blip.github.io/Cutuuu/`
(Pages has no server, so Gemini can't run there; the companion uses its
preloaded answers, which cover all common problems.)

## Gemini AI Studio API (free) — exact setup
1. Open **aistudio.google.com**, sign in with Google
2. Click **Get API key** → **Create API key** → copy the key
3. In **Vercel** → your Cutuuu project → **Settings → Environment Variables**
4. Add `GEMINI_API_KEY` = the copied key (Production + Preview)
5. Optional: `GEMINI_MODEL` = `gemini-3.5-flash` (already the default)
6. **Redeploy** the project

⚠️ Never paste the key into GitHub, `config.js`, or chat. It lives only in
Vercel's environment variables; `api/chat.js` reads it server-side.
Free tier is rate-limited and Google may use free-tier prompts to improve
its products — fine for this personal site, don't send secrets through it.

## Notes
- The companion gives general comfort/care only, not medical advice.
  Breathing trouble, chest tightness, high fever → see a doctor.
- Previous version was a single 1 MB `index.html` (95% one embedded image)
  depending on Tailwind/Lucide/confetti CDNs. This version is ~35 KB,
  self-contained, and works even if a CDN is down.
