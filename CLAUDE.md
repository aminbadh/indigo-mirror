# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project: Indigo Mirror

Hackathon MVP for Indigo Company Tunisia. Theme: **Data-Driven Customer Satisfaction System**.

**Problem**: Indigo store managers can collect customer feedback but cannot convert it into clear, prioritized insights fast enough — so the same experience problems repeat.

**MVP in one sentence**: A store manager launches a short customer feedback survey (QR flow), and the system automatically surfaces the top pain point and a recommended action.

## Architecture

Next.js app at the repo root (no monorepo). Frontend-only for the MVP — all data is hardcoded/mocked for the demo.

```
indigo-mirror/
  app/
    dashboard/        # Manager dashboard (dark navy theme)
    survey/[token]/   # Customer survey form (light theme)
    style-guide/      # Design token reference (dev only)
  components/
    layout/           # Shared layout components (header)
    ui/               # shadcn/ui components
  public/
    assets/           # Logo variants and brand assets
```

### Two surfaces

- **Customer survey** (`/survey/[token]`) — mobile-first, 30-second form: satisfaction score + structured issue picker + open comment. No login, accessed via QR code.
- **Manager dashboard** (`/dashboard`) — views the insight card for a store. All data is seeded for the demo.

### Theming

- Dashboard uses the `.dark` class (scoped in `app/dashboard/layout.tsx`) — Indigo navy palette
- Survey stays in light mode (white background)
- Design tokens live in `app/globals.css` as CSS custom properties (oklch format, Tailwind v4)

## Core Demo Scenario

> A Zara store manager places a QR code near checkout. Ten customers submit a 30-second survey. The system detects the top theme is "checkout waiting time", shows 3 supporting comments, and recommends improving staffing during peak hours.

The seeded demo data must match this scenario exactly.

## Key Constraints

- **Scope is frozen**: no survey builder, no multi-store comparison, no role management, no historical analytics.
- **Demo reliability > feature count**: the insight card must always render, even on seeded data.
- **Fallback path**: if the QR live flow fails during demo, switch to seeded data and show the same insight card. This path must be reachable in ≤2 clicks.
- **5 questions max** on the customer survey — lower is better.

## Development Commands

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm run start   # production check before demo
npm run lint
```
