# ELARABY — Youssef Ehab | Portfolio

Personal portfolio of **Youssef Ehab** — third-year Informatics student at
Moscow Polytechnic University (Cheboksary Branch), Russia.

Focus: front-end development, visual design, and interactive web tools.

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS 4**
- Geist font (Sans + Mono)

## Sections

- **Hero** — "I DESIGN. I BUILD. I MAKE IDEAS REAL." with a featured project peek
- **Selected Work** — 3 projects:
  1. Monolith — Architectural Studio Web Concept
  2. Kinetix — Brand Identity & Visual Direction Study
  3. Token Matrix — Interactive Layout & Spacing Explorer (live demo)
- **Capabilities** — Web / Visual / Interactive Systems & Tools
- **About** — profile metadata
- **Contact** — 3-step project brief form (type → budget → details) with
  honeypot + rate limiting, delivered via Formspree, plus direct email

## Features

- Light / dark theme (saved in localStorage, respects system preference)
- Responsive 12-column editorial grid
- Hide-on-scroll header with blur
- Accessible modal (focus trap, Escape to close)
- Form validation + spam protection (honeypot, 3 requests / 10 min per IP)

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Contact form setup (Formspree)

The brief form posts to `/api/brief`, which forwards to Formspree.
Create a free form at https://formspree.io and set the endpoint:

```bash
# .env.local
FORMSPREE_ENDPOINT=https://formspree.io/f/xxxxxxx
```

Without it, the form returns HTTP 503 and the site shows the direct-email
fallback.

## Deploy

The easiest way is [Vercel](https://vercel.com/new): import the repo, add the
`FORMSPREE_ENDPOINT` env variable, deploy.
