# evently — Event & Workshop Management Portal

A beginner-friendly full-stack event portal built with React, Vite, Tailwind CSS, Express, and Supabase PostgreSQL.

## Features

- Responsive public event listing with search, category filters, date sorting, empty/loading/error states, and detail view.
- Registration form with required-field, email, and contact validation.
- Backend-enforced duplicate registration prevention, capacity checks, and dynamic seat counts.
- Admin dashboard with summary cards, event create/edit/delete, status management, and registration counts.

## Setup

1. Install Node.js 18+ and create a Supabase project.
2. Copy `.env.example` to `.env` and add the project URL and **service role** key. The service role key is server-only and must never be committed or exposed to Vite.
3. In Supabase SQL Editor, run [`supabase/schema.sql`](./supabase/schema.sql), then optionally [`supabase/seed.sql`](./supabase/seed.sql).
4. Install dependencies and start both applications:

```bash
npm install
npm run dev
```

The React app runs at `http://localhost:5173` and the API at `http://localhost:3001`. Use `npm run build` for a production client build and `npm start` for the API.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `SUPABASE_URL` | Supabase project URL used by Express |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only Supabase key used for database writes |
| `PORT` | Optional API port, defaults to `3001` |
| `VITE_API_URL` | Optional API origin for deployments; leave empty in local development |

## Database model

`events` stores event content, status, date, capacity, and image. `registrations` references an event with `on delete cascade`. A unique constraint on `(event_id, email)` is the database-level duplicate-registration guard; the API additionally checks capacity and returns clear REST errors.

For a production deployment, put the admin surface behind authentication before exposing it publicly. This assignment keeps the admin view intentionally simple and focused on the requested CRUD workflow.
