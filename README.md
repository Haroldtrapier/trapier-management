# Trapier Management Website

Next.js 14 (App Router) + Tailwind site for Trapier Management LLC, deployed on Vercel.

## Pages
| Route | Purpose |
|---|---|
| `/` | Home: services, industry verticals, Sturgeon AI, GovCon services, product suite |
| `/ai-maturity-model` | 8-dimension / 5-level framework and 90-day engagement |
| `/ai-maturity-assessment` | Interactive 8-question assessment, scored results, lead capture |
| `/roi-calculator` | AI ROI estimator |
| `/contact` | Contact form (supports `?interest=...` prefill) |
| `/products/*` | Sturgeon AI, GovCon Command Center, Harpoon AI, Empire Build Lab |

## API routes
- `POST /api/contact` – emails the lead to `CONTACT_EMAIL_TO`
- `POST /api/assessment` – emails assessment score + breakdown
- `POST /api/morgan` – Morgan chat assistant (Claude via `@anthropic-ai/sdk`)

Without Gmail credentials, leads are logged to the server console (visible in Vercel logs) instead of emailed. Set `LEAD_WEBHOOK_URL` to also push leads to n8n/CRM.

## Setup
```bash
npm install
cp .env.example .env.local   # fill in values
npm run dev
```

## Deploy (Vercel)
Push to `main`. Set the variables from `.env.example` in Vercel → Project → Settings → Environment Variables. Morgan needs only `ANTHROPIC_API_KEY`; the old Railway backend in `backend/` is no longer required.
