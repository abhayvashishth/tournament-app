# Tournament App — Project Brief

## What we're building
A mobile-first tournament hosting web app for Indian mobile gamers.
Games supported: PUBG Mobile, COD Mobile, Valorant, Delta Force Mobile, Rainbow Six Mobile, Asphalt Legends.
Players pay entry fees, winners get prize money, platform takes commission.

## Tech stack
- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- Supabase (backend, auth, database, realtime)
- Firebase (push notifications)

## UI Direction
- Dark theme always
- Purple accent color (#7c3aed)
- Mobile-first, responsive on tablet and desktop
- Feels like a native app, not a website
- Inspired by: Option 01 split countdown layout we designed

## Current progress
- Project created, default Next.js page still showing
- No components built yet
- Starting with landing page first

## Folder structure plan
app/
├── page.tsx              → Landing page (homepage)
├── layout.tsx            → Root layout, navbar, fonts, metadata
├── globals.css           → Global styles
├── tournaments/
│   └── page.tsx          → Browse all tournaments
├── tournaments/[id]/
│   └── page.tsx          → Single tournament detail page
├── profile/
│   └── page.tsx          → Player profile & dashboard
├── leaderboard/
│   └── page.tsx          → Global leaderboard
└── admin/
    └── page.tsx          → Admin panel (create/manage tournaments)

components/
├── Navbar.tsx            → Top navigation
├── HeroSection.tsx       → Landing page hero with countdown
├── TournamentCard.tsx    → Reusable tournament card
├── CountdownTimer.tsx    → Live countdown component
└── LiveBadge.tsx         → "Live now" green dot badge

## Design decisions made
- Split hero layout: countdown + CTA on left, trending tournaments on right
- Live player count in hero for social proof
- Slot progress bars on tournament cards
- "Almost full 🔥" urgency tags
- Winner ticker at top (to add later)

## Rules for Claude Code
- Always mobile-first, use Tailwind responsive prefixes (sm:, md:, lg:)
- Never use plain CSS unless absolutely necessary, always Tailwind classes
- All components go in /components folder
- All pages go in /app folder following Next.js App Router conventions
- Always use TypeScript, never plain JavaScript
- Keep components small and reusable