# JobPilot — AI-Powered Job Application Tracker

> Track every application, get AI match scores and auto-generate tailored cover letters — all in one place.

**Stack:** Next.js 15 · TypeScript · Supabase · Claude AI · Tailwind CSS · Vercel

---

## Features

- **Kanban Board** — drag & drop applications across Wishlist → Applied → Interview → Offer
- **AI Match Score** — paste a job description, Claude scores your fit 0–100 with strengths/gaps
- **Cover Letter Generator** — tailored, human-sounding cover letters in seconds
- **Analytics Dashboard** — response rate, interview conversion, pipeline distribution charts
- **Row Level Security** — each user only sees their own data (Supabase RLS)
- **CI/CD** — GitHub Actions type-checks and builds on every push

---

## Quick Start (local)

### 1. Clone

```bash
git clone https://github.com/<your-username>/jobpilot.git
cd jobpilot
npm install
```

### 2. Set up Supabase

1. Create a free project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run the contents of `supabase/schema.sql`
3. Go to **Project Settings → API** and copy your URL + anon key

### 3. Set environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
ANTHROPIC_API_KEY=sk-ant-api03-...
```

Get your Anthropic API key at [console.anthropic.com](https://console.anthropic.com) (~$5 free credit).

### 4. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Deploy to Vercel (production)

### One-click deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/<your-username>/jobpilot)

### Manual

```bash
npm i -g vercel
vercel --prod
```

Add these environment variables in your Vercel project settings:

| Variable | Where to get it |
|----------|----------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase → Project Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase → Project Settings → API |
| `ANTHROPIC_API_KEY` | console.anthropic.com → API Keys |

### GitHub Actions CI

Add the same three variables as **Repository Secrets** in:
`GitHub → Settings → Secrets and variables → Actions`

The CI pipeline runs `type-check` + `build` on every push to `main`.

---

## Project Structure

```
jobpilot/
├── app/
│   ├── (auth)/login/         # Sign in page
│   ├── (auth)/register/      # Sign up page
│   ├── dashboard/            # Kanban board + analytics
│   ├── api/
│   │   ├── applications/     # CRUD (GET/POST/PATCH/DELETE)
│   │   ├── analyze/          # Claude AI match scoring
│   │   └── cover-letter/     # Claude cover letter generation
│   └── page.tsx              # Landing page
├── components/
│   ├── ApplicationModal.tsx  # Add/edit application form
│   ├── AIAnalysisModal.tsx   # AI analysis + cover letter UI
│   └── StatsPanel.tsx        # Recharts analytics
├── lib/
│   ├── claude.ts             # Anthropic SDK helpers
│   ├── supabase/             # Server + client Supabase clients
│   └── utils.ts              # Formatting helpers
├── types/index.ts            # TypeScript interfaces
├── supabase/schema.sql       # DB schema + RLS policies
└── .github/workflows/ci.yml  # GitHub Actions
```

---

## Architecture

```
Browser (Next.js)
    │
    ├── /dashboard  →  Supabase (PostgreSQL + Auth)
    │                      ↑ Row Level Security
    │
    └── /api/analyze  →  Anthropic Claude API
        /api/cover-letter
```

---

## Cost

| Service | Cost |
|---------|------|
| Vercel (hobby) | Free |
| Supabase (free tier, 500MB DB) | Free |
| Anthropic API (~100 analyses/month) | ~$1–3/month |

---

## License

MIT
