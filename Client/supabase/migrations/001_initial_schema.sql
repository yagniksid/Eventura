-- Eventyura backend schema
-- Run in Supabase SQL Editor: https://supabase.com/dashboard → SQL → New query

create extension if not exists "pgcrypto";

-- Destinations
create table if not exists public.destinations (
  slug text primary key,
  name text not null,
  country text not null,
  region text not null check (region in ('Europe', 'Asia', 'Africa', 'Americas', 'Oceania')),
  image text not null,
  tagline text not null,
  description text not null,
  price_from integer not null,
  rating numeric(3, 2) not null,
  reviews integer not null default 0,
  highlights jsonb not null default '[]'::jsonb,
  best_season text not null,
  duration text not null,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

-- Hotels
create table if not exists public.hotels (
  slug text primary key,
  name text not null,
  city text not null,
  country text not null,
  image text not null,
  tagline text not null,
  description text not null,
  price_per_night integer not null,
  rating numeric(3, 2) not null,
  reviews integer not null default 0,
  amenities jsonb not null default '[]'::jsonb,
  category text not null check (category in ('Resort', 'Boutique', 'Chalet', 'Riad', 'Villa')),
  published boolean not null default true,
  created_at timestamptz not null default now()
);

-- Events / experiences
create table if not exists public.events (
  slug text primary key,
  title text not null,
  location text not null,
  image text not null,
  category text not null check (category in ('Festival', 'Adventure', 'Culinary', 'Cultural', 'Wellness')),
  date text not null,
  iso_date date not null,
  description text not null,
  price integer not null,
  spots_left integer not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
);

-- Contact form inquiries
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  destination text,
  message text not null,
  status text not null default 'new' check (status in ('new', 'read', 'replied', 'archived')),
  created_at timestamptz not null default now()
);

-- Indexes
create index if not exists destinations_region_idx on public.destinations (region);
create index if not exists hotels_category_idx on public.hotels (category);
create index if not exists events_category_idx on public.events (category);
create index if not exists inquiries_created_at_idx on public.inquiries (created_at desc);

-- Row Level Security
alter table public.destinations enable row level security;
alter table public.hotels enable row level security;
alter table public.events enable row level security;
alter table public.inquiries enable row level security;

-- Public read for published catalog
create policy "Public read destinations"
  on public.destinations for select
  using (published = true);

create policy "Public read hotels"
  on public.hotels for select
  using (published = true);

create policy "Public read events"
  on public.events for select
  using (published = true);

-- Anyone can submit a contact inquiry (anon key) — service role bypasses RLS for admin/seed
create policy "Public insert inquiries"
  on public.inquiries for insert
  with check (true);
