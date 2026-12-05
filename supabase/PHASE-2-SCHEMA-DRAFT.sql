-- Draft only: not required to run Phase 1.
-- We will review and finalize this schema during Phase 2.
create extension if not exists pgcrypto;

create table if not exists public.divisions (
  id text primary key,
  name text not null,
  short_name text not null,
  display_order integer not null default 0,
  is_published boolean not null default true
);

create table if not exists public.offices (
  id text primary key,
  division_id text not null references public.divisions(id) on delete cascade,
  name text not null,
  display_order integer not null default 0,
  is_published boolean not null default true
);

create table if not exists public.sections (
  id text primary key,
  office_id text not null references public.offices(id) on delete cascade,
  name text not null,
  display_order integer not null default 0,
  is_published boolean not null default true
);

create table if not exists public.personnel (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  position text not null,
  photo_url text,
  division_id text not null references public.divisions(id),
  office_id text not null references public.offices(id),
  section_id text references public.sections(id),
  reports_to uuid references public.personnel(id) on delete set null,
  display_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.divisions enable row level security;
alter table public.offices enable row level security;
alter table public.sections enable row level security;
alter table public.personnel enable row level security;

-- Phase 2 policies will be added after the admin-authentication design is confirmed.
-- Do not enable public write access.
