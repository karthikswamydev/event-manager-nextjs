# Next.js Event Manager

Minimal production-structured Next.js 15 application demonstrating App Router capabilities.

## Architecture

### Folder Structure

- **app/** - Next.js App Router (file-system based routing)
  - `layout.tsx` - Root layout with global styles
  - `page.tsx` - Landing page (SSG - Static Site Generation)
  - `events/page.tsx` - Event list (ISR - Incremental Static Regeneration)
  - `events/[id]/page.tsx` - Event details (SSR - Server-Side Rendering)
  - `dashboard/page.tsx` - Auth dashboard (SSR)
  - `api/events/route.ts` - API endpoint

- **components/** - Reusable UI components
  - Server Components by default
  - Client Components marked with "use client"

- **lib/server/** - Server-only utilities
  - `db.ts` - Prisma client singleton
  - `eventService.ts` - Business logic & CRUD operations
  - Data fetching logic

- **lib/client/** - Client-side utilities
  - Custom hooks
  - Browser-only helpers

- **prisma/** - Database layer
  - `schema.prisma` - Database schema (User, Event, Attendee)
  - `seed.ts` - Initial data seeding

## Database Architecture

### Prisma + SQLite

- **Prisma ORM** runs exclusively on the server
- **SQLite** for local development (production would use PostgreSQL/MySQL)
- **Service Layer** (eventService.ts) handles all database operations
- **No database logic** in UI components - only in lib/server/

### How Server Components Access Database Safely

1. **Server Components run on the server** - never sent to the client
2. **Direct database access** - can import Prisma client directly
3. **No API layer needed** - Server Components call service functions directly
4. **Type-safe** - Prisma generates TypeScript types automatically
5. **Zero client bundle** - database code never reaches the browser

## Rendering Strategies

- **SSG** (Static): Landing page - built at build time
- **ISR** (Incremental Static Regeneration): Events list - revalidates every 60s
- **SSR** (Server-Side Rendering): Event details & dashboard - fresh on every request

## Getting Started

```bash
npm install
npm run db:push      # Create database schema
npm run db:seed      # Seed with sample data
npm run dev          # Start dev server
```

Open [http://localhost:3000](http://localhost:3000)

## Database Commands

```bash
npm run db:push      # Push schema changes to database
npm run db:seed      # Seed database with initial data
npm run db:studio    # Open Prisma Studio (GUI)
```

## Key Features

- Server Components by default (zero JS to client)
- Client Components only for interactivity
- TypeScript for type safety
- Tailwind CSS for styling
- API Routes for backend logic
- Prisma ORM with SQLite database
- Service layer architecture
