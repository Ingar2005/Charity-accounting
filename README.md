# Charity Accounts — Riverside Community Trust

A treasury dashboard for tracking campaigns, donors, donations and expenses. Built with Next.js 14 (App Router) + TypeScript, ported from the [Claude Design](https://claude.ai/design) prototype `Charity Accounts.dc.html`.

All data (campaigns, donors, donations, expenses, activity log) lives in the browser's `localStorage` — there is no backend. This mirrors the original prototype's "data saved in this browser only" behaviour.

## Features

- **Campaigns** — cards or table layout (toggle in Appearance), target/raised/expenses/balance tracking, archive/unarchive.
- **Donors** — search, soft-delete/restore, per-donor donation history + activity log drawer.
- **Donations** — add/edit/delete, mark paid/pending, fuzzy donor & campaign autocomplete.
- **Expenses** — add/edit/delete, file-based proof of payment (stored as a data URL) with image/PDF preview.
- **Appearance** — accent color, density (comfortable/compact) and campaign layout (cards/table), persisted alongside the data.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploying to Vercel

1. Push this project to a GitHub/GitLab/Bitbucket repo.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo — Vercel auto-detects Next.js, no config needed.
3. Deploy. That's it; there are no environment variables or backend services to configure.

Or from the CLI:

```bash
npm i -g vercel
vercel
```

## Project structure

```
app/                Next.js App Router entry (layout, page, global styles)
components/         UI components (views, modals, sidebar)
components/ui/      Small shared primitives (Pill, StatCard, shared style objects)
hooks/useCharityStore.ts   All app state + actions (mirrors the original prototype's Component logic)
lib/                Types, formatting helpers, derived-totals helpers, seed data, localStorage helpers
```

## Notes

- Data resets if you clear site data / use a different browser — same as the original prototype.
- Proof-of-payment files are stored inline as base64 data URLs in `localStorage`, so very large files can hit the browser's storage quota.
