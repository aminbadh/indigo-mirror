# Indigo Mirror

Frontend presentation of **Indigo Mirror** — a data-driven customer satisfaction system built for Indigo Company Tunisia.

> A store manager launches a short customer feedback survey via QR code, and the system automatically surfaces the top pain point and a recommended action.

## What it is

This is a hackathon MVP demo: a Next.js frontend that simulates the full flow of a customer satisfaction platform. All data is seeded/mocked for the demo — there is no backend or database.

**The demo scenario**: a store manager places a QR code near checkout. Customers submit a 30-second survey. The system detects the top theme ("checkout waiting time"), shows supporting comments, and recommends an action (improve staffing during peak hours).

## Two surfaces

- **Customer survey** (`/survey/[token]`) — mobile-first form: satisfaction score, structured issue picker, open comment. No login required, accessed via QR code.
- **Manager dashboard** (`/dashboard`) — displays the auto-generated insight card for a store, with the top pain point and recommended action.

## Stack

- Next.js (App Router)
- Tailwind CSS v4 with oklch design tokens
- shadcn/ui components
- Frontend-only — no backend, all data hardcoded for demo

## Running locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Production check before demo:

```bash
npm run build && npm run start
```

## Project structure

```
app/
  dashboard/        # Manager dashboard (dark navy theme)
  survey/[token]/   # Customer survey form (light theme)
  style-guide/      # Design token reference (dev only)
components/
  layout/           # Shared layout components
  ui/               # shadcn/ui components
public/
  assets/           # Logo variants and brand assets
```
