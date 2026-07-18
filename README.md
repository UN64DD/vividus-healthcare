# Vividus Health Care — Appointment Reservation System

A lightweight appointment reservation system built with Next.js Server Actions, PostgreSQL, and Prisma.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Database:** PostgreSQL with Prisma 7
- **Styling:** Tailwind CSS 4
- **Auth:** Cookie-based admin session with bcryptjs

## Features

- **Public website** with service listings and clinic info
- **Appointment booking** — 3-step flow (service → date/time → patient info)
- **Appointment lookup** — patients use booking reference + phone to view, reschedule, or cancel
- **Admin dashboard** with stats overview
- **Appointment management** — search, filter by status/date, update status
- **Patient management** — list, search, edit, delete
- **Service management** — CRUD with inline editing
- **Clinic schedule** — weekly hours editor
- **Settings** — clinic name, phone, email, address
- **Search and pagination** across admin tables

## Database Schema (5 Tables)

| Table | Purpose |
|-------|---------|
| `users` | Admin accounts |
| `patients` | Patient records (no login required) |
| `services` | Available services with duration and price |
| `appointments` | Bookings with status tracking |
| `settings` | Clinic configuration key-value pairs |

Appointment statuses: `PENDING`, `CONFIRMED`, `COMPLETED`, `CANCELLED`

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL running locally or remote

### Setup

```bash
# Install dependencies
npm install

# Configure your database connection
# Edit .env and set DATABASE_URL

# Push schema to database
npx prisma db push

# Seed default data (admin user, services, settings)
npm run db:seed

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Default Admin Credentials

- **Email:** admin@vividus.com
- **Password:** admin123

## Project Structure

```
src/
├── app/
│   ├── page.tsx                    # Public homepage
│   ├── book/
│   │   ├── page.tsx                # Booking form (client)
│   │   └── confirmation/page.tsx   # Booking confirmation
│   ├── lookup/
│   │   ├── page.tsx                # Find appointment by ref + phone
│   │   └── [reference]/page.tsx    # Appointment details
│   └── admin/
│       ├── layout.tsx              # Admin layout with auth guard
│       ├── page.tsx                # Dashboard
│       ├── login/page.tsx          # Admin login
│       ├── appointments/page.tsx   # Appointment list
│       ├── patients/page.tsx       # Patient list
│       ├── services/page.tsx       # Service management
│       ├── schedule/page.tsx       # Weekly hours
│       └── settings/page.tsx       # Clinic settings
├── actions/
│   ├── appointments.ts             # Booking, status, lookup actions
│   ├── auth.ts                     # Login, logout, session
│   ├── patients.ts                 # Patient CRUD
│   ├── services.ts                 # Service CRUD
│   └── settings.ts                 # Settings read/write
├── components/
│   ├── Header.tsx                  # Public navigation
│   ├── Footer.tsx                  # Public footer
│   ├── Sidebar.tsx                 # Admin sidebar nav
│   ├── AdminHeader.tsx             # Admin top bar
│   ├── AppointmentsTable.tsx       # Admin appointments table
│   ├── PatientsTable.tsx           # Admin patients table
│   ├── ServicesPageClient.tsx      # Admin services with inline forms
│   └── AppointmentDetailClient.tsx # Patient-facing appointment view
└── lib/
    ├── prisma.ts                   # Prisma client singleton
    └── utils.ts                    # Helpers (booking ref, formatting)
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run lint` | Run ESLint |
| `npx prisma db push` | Push schema changes to database |
| `npm run db:seed` | Seed database with defaults |
| `npm run db:reset` | Reset and re-seed database |

## Deployment

Set the `DATABASE_URL` environment variable to your PostgreSQL connection string and deploy to any Next.js-compatible platform (Vercel, Railway, etc.).
# vividus-healthcare
