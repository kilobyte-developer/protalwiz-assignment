create extension if not exists "pgcrypto";

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null check (category in ('Technology', 'Business', 'Design', 'Workshop')),
  description text not null,
  event_date date not null,
  event_time text not null,
  venue text not null,
  image_url text,
  capacity integer not null check (capacity > 0),
  status text not null default 'Upcoming' check (status in ('Upcoming', 'Ongoing', 'Completed')),
  created_at timestamptz not null default now()
);

create table if not exists public.registrations (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events(id) on delete cascade,
  full_name text not null,
  email text not null,
  contact_number text not null,
  created_at timestamptz not null default now(),
  unique (event_id, email)
);

alter table public.events enable row level security;
alter table public.registrations enable row level security;

-- The Express API uses the service-role key, so public policies are not needed.
-- Never expose SUPABASE_SERVICE_ROLE_KEY in browser code.
