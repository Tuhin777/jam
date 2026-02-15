# IIT JAM Chemistry 2026 — Study Tracker

A full-stack GitHub-style study tracker built with **Next.js 14**, **Supabase**, and **Tailwind CSS**.

## Features

| Feature | Description |
|---------|-------------|
| 🎯 Dashboard | Live countdown, stats, heatmap, leaderboard preview |
| 📚 Syllabus | 102 topics across 4 subjects, video + notes tracking |
| 📊 Progress | Charts, per-subject breakdown, full leaderboard |
| 💬 Doubts | Real-time Q&A with threaded replies |
| 👤 Profile | Edit profile, view stats, dark/light mode |

## Quick Deploy (10 minutes, FREE)

### Step 1 — Database (Supabase)
1. Create a free account at [supabase.com](https://supabase.com)
2. New project → remember the password
3. Go to **SQL Editor** → paste `database/supabase_schema.sql` → Run
4. Go to **Table Editor → syllabus** → Import CSV or use the JSON seed

### Step 2 — Deploy (Vercel)
1. Push this repo to GitHub (or zip upload)
2. Go to [vercel.com](https://vercel.com) → Import project
3. Add environment variables from `.env.local.example`
4. Deploy → done!

### Step 3 — Seed Data
In Supabase SQL Editor run:
```sql
-- Seed script is in database/seed_syllabus.json
-- Use the Supabase import or the seed script
```

## Local Development

```bash
cd nextjs-app
npm install
cp .env.local.example .env.local
# Fill in your Supabase credentials
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Tech Stack

- **Next.js 14** (App Router)
- **Supabase** (PostgreSQL + Auth + Realtime)
- **Tailwind CSS** (GitHub-style design system)
- **Framer Motion** (animations)
- **Recharts** (progress charts)
- **react-hot-toast** (notifications)

## Deployment Cost

| Service | Cost |
|---------|------|
| Vercel | FREE (Hobby tier) |
| Supabase | FREE (500MB DB) |
| **Total** | **$0/month** |
