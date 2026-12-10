# Atelier — website and portfolio CMS for an interior studio

A calm, editorial website for an interior architecture studio, with a simple admin panel where the studio adds projects and uploads photos from a phone. **Demo project for a fictional studio.**

**Live demo:** https://atelier-studio-interiors.vercel.app · **Admin:** [/admin](https://atelier-studio-interiors.vercel.app/admin) (press “Try the live demo”, no password)

## What the client gets

- **Website**: home page with photo hotspots, project list with category filter, a case-study page for every project, a consultation form.
- **Admin panel**: add and edit projects, upload photos (drag and drop or from the phone camera roll), reorder the portfolio, hide drafts, and read consultation requests in one inbox.
- **Live demo login**: one click, no password. Sample content is restored every night.
- **Fast and SEO-ready**: public pages are pre-rendered, images are optimised, sitemap, Open Graph image and structured data are included.

## Stack

Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS 4 · PostgreSQL + Prisma 7 · Auth.js · Zod · sharp · Vitest

## How it works

- Projects live in Postgres. The site reads them through a cache that is cleared the moment something is saved in the admin, so changes appear right away.
- Uploaded photos are checked and converted on the server (WebP, max 2400 px, metadata removed) and stored in the database, so no extra storage service is needed. They are served from `/media/<id>` with a one-year cache.
- Big phone photos are shrunk in the browser before upload.
- Forms are validated on the server, rate limited and protected with a honeypot. Admin pages and actions check the session on every request.
- New consultation requests can be emailed to the studio (optional, via Resend).

## Run locally

```bash
npm install
cp .env.example .env          # fill AUTH_SECRET and ADMIN_PASSWORD
npm run db:local              # local PostgreSQL on port 5434 (keep it running)
npm run db:migrate && npm run db:seed
npm run dev
```

Open http://localhost:3000 and http://localhost:3000/admin.

## Checks

```bash
npm test          # forms, web addresses, photo processing
npm run typecheck
npm run build
```

## Deploy

Vercel + any Postgres (Neon, Supabase). Set the variables from `.env.example`. `vercel.json` schedules the nightly demo reset (`CRON_SECRET` is required).

Photos: [Unsplash](https://unsplash.com/license).
