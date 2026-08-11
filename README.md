# Rajveer Singh — Portfolio

Next.js 16 (App Router, TypeScript, Tailwind v4) portfolio built from resume data.

## Before running

1. **Profile photo** — drop your photo at `public/images/profile.jpg` (used by the hero section via `next/image`).
2. **GitHub URL** — update `github` in `src/lib/data.ts` (currently a placeholder).
3. **Env vars** — copy `.env.example` to `.env.local` and fill in:
   - `RESEND_API_KEY` — from [resend.com](https://resend.com) (free tier: 100 emails/day, 3000/month).
   - `CONTACT_TO_EMAIL` — your email, where contact form submissions land.
   - `CONTACT_FROM_EMAIL` — sender address. `onboarding@resend.dev` works out of the box on Resend's shared domain; verify your own domain in Resend later for a branded sender.
   - `NEXT_PUBLIC_SITE_URL` — your deployed URL, used in metadata, sitemap, and JSON-LD.

## Run locally

```bash
npm install
npm run dev
```

## Deploy (Vercel — recommended)

```bash
npx vercel
```

Or connect the repo at [vercel.com/new](https://vercel.com/new). Add the same env vars from `.env.example` in Project Settings → Environment Variables. Vercel builds and deploys on every push automatically.

## SEO covered

- Per-page `Metadata` (title template, description, OG/Twitter cards) in `src/app/layout.tsx`.
- `Person` JSON-LD structured data for rich search results.
- `robots.ts` and `sitemap.ts` (App Router file conventions) — auto-served at `/robots.txt` and `/sitemap.xml`.
- Semantic HTML headings, `alt` text on the profile image.
- Static prerendering for the homepage (fast TTFB, good Core Web Vitals).

To finish: add a real `og-image.png` (1200x630) in `public/`, and set `NEXT_PUBLIC_SITE_URL` to your real domain before deploying — the OG/Twitter image URLs and canonical URL are derived from it.

## Security covered

- **Headers** (`next.config.ts`): CSP, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Strict-Transport-Security`, `Referrer-Policy`, `Permissions-Policy`.
- **Contact API** (`src/app/api/contact/route.ts`):
  - Server-side validation with `zod` (never trusts client-side checks alone).
  - Honeypot field to silently drop bot submissions.
  - Origin check to reject cross-site POSTs.
  - Per-IP in-memory rate limiting (5 requests/minute) — a soft defense layer; Resend also has its own abuse detection. On serverless (Vercel), this in-memory limiter resets across cold starts / separate instances, so treat it as best-effort, not a hard guarantee. For stricter limits at scale, swap in Upstash Redis or Vercel's rate-limiting middleware.
  - HTML-escaping of user input before it's interpolated into the outgoing email, preventing HTML/script injection in the email body.
  - Generic error responses (no stack traces or internal details leaked to the client).

## Contact form email flow

Form (client) → `POST /api/contact` → validated → sent via Resend → arrives in `CONTACT_TO_EMAIL` with `replyTo` set to the sender's email, so you can hit Reply directly.
