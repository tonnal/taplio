# Taplio — AI-Powered LinkedIn Growth Platform

A full-stack LinkedIn growth platform built with Next.js 16, TypeScript, Tailwind CSS, shadcn/ui, Prisma, Supabase, tRPC, and Claude AI.

## Features

- **AI Content Creation** — Generate posts, hooks, carousels, and comments powered by Claude API
- **Post Composer** — Rich editor with LinkedIn preview, first comment, media upload, and poll creation
- **Post Scheduling** — Calendar, queue, and kanban views with BullMQ-powered publishing engine
- **Viral Post Inspiration** — Searchable database of 500+ viral posts with filters and repurpose tools
- **Engagement Tools** — AI-powered comment generation, reply manager, and auto-DM
- **Analytics Dashboard** — Follower growth, impressions, engagement rate charts, and post performance
- **Contact Management** — Lead database, dynamic lists, and bulk DM with templates
- **Carousel Builder** — Visual slide editor with AI generation and PDF export
- **Team Management** — Organizations, roles (Admin/Writer/Client), and approval workflows
- **Chrome Extension API** — 6 endpoints for a companion browser extension
- **Dark Mode** — Full light/dark theme support

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 16 (App Router), TypeScript, Tailwind CSS, shadcn/ui |
| Backend | Next.js API Routes, tRPC |
| Database | PostgreSQL via Prisma ORM |
| Auth | Supabase Auth (Email, Google OAuth, LinkedIn OAuth) |
| AI | Anthropic Claude API (claude-sonnet-4-20250514) |
| Queue | BullMQ + Redis |
| Storage | Supabase Storage |
| Real-time | Supabase Realtime |

## Getting Started

### Prerequisites

- Node.js 20+
- Docker & Docker Compose
- An Anthropic API key

### 1. Clone and install

```bash
git clone <repo-url> taplio
cd taplio
npm install
```

### 2. Set up environment variables

```bash
cp .env.example .env
# Edit .env with your actual API keys
```

### 3. Start database services

```bash
docker compose up -d
```

This starts PostgreSQL (port 5432) and Redis (port 6379).

### 4. Set up the database

```bash
npx prisma migrate dev --name init
npx prisma db seed
```

### 5. Start the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/
│   ├── (app)/                 # Authenticated app routes
│   │   ├── dashboard/         # Home dashboard
│   │   ├── create/            # Post composer + AI tools
│   │   ├── schedule/          # Calendar, queue, kanban
│   │   ├── inspiration/       # Viral post discovery
│   │   ├── engage/            # Comment feeds & reply manager
│   │   ├── analytics/         # Charts & post performance
│   │   ├── contacts/          # Contact/lead management
│   │   ├── carousel/          # Visual carousel builder
│   │   ├── team/              # Organization management
│   │   └── settings/          # Profile, billing, AI prefs
│   ├── (auth)/                # Login, signup, OAuth callbacks
│   └── api/
│       ├── trpc/              # tRPC API handler
│       ├── auth/linkedin/     # LinkedIn OAuth callback
│       └── extension/         # Chrome extension API endpoints
├── components/
│   ├── layout/                # Sidebar, header
│   ├── providers.tsx          # tRPC, React Query, theme providers
│   └── ui/                    # shadcn/ui components
├── lib/
│   ├── ai.ts                  # Claude API service + credit tracking
│   ├── linkedin.ts            # LinkedIn API service (placeholder)
│   ├── prisma.ts              # Prisma client singleton
│   ├── queue.ts               # BullMQ post publishing queue
│   ├── redis.ts               # Redis connection
│   ├── supabase/              # Supabase client/server/middleware
│   └── trpc/                  # tRPC setup
├── server/routers/            # tRPC routers (post, ai, analytics, etc.)
└── generated/prisma/          # Prisma generated client
```

## API Routes (Chrome Extension)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/extension/my-stats` | User profile stats |
| GET | `/api/extension/top-posts` | User's top published posts |
| POST | `/api/extension/save-post` | Save a viral post to collection |
| POST | `/api/extension/save-contact` | Add contact to a list |
| GET | `/api/extension/network-hits` | Trending viral posts |
| POST | `/api/extension/smart-reply` | AI-generate comment/reply |

## Database Schema

20+ models covering users, posts, scheduling, analytics, contacts, engagement, AI tracking, and team management. See `prisma/schema.prisma` for the full schema.

## Environment Variables

See `.env.example` for all required variables:

- `DATABASE_URL` — PostgreSQL connection string
- `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase project
- `ANTHROPIC_API_KEY` — Claude API key
- `LINKEDIN_CLIENT_ID` / `LINKEDIN_CLIENT_SECRET` — LinkedIn OAuth app
- `STRIPE_SECRET_KEY` — Stripe for billing
- `REDIS_URL` — Redis connection

## License

Private — All rights reserved.
