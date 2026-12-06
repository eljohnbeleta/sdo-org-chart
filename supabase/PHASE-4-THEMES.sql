-- Phase 4: Theme Customization Table & Policies
-- Run this in your Supabase Dashboard -> SQL Editor.

create table if not exists public.themes (
  id text primary key default 'default',
  preset_name text not null default 'Orange & Blue (Default)',
  primary_color text not null default '#123D70',
  secondary_color text not null default '#E87519',
  bg_color text not null default '#FFFFFF',
  card_bg_color text not null default '#DCE6EF',
  logo_url text,
  bg_image_url text,
  font_family text not null default 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
  is_active boolean not null default true,
  updated_at timestamptz not null default now()
);

alter table public.themes enable row level security;

grant select on public.themes to anon;
grant select, insert, update, delete on public.themes to authenticated;

drop policy if exists "Public read active theme" on public.themes;
create policy "Public read active theme"
  on public.themes for select
  using (is_active = true);

drop policy if exists "Authenticated write themes" on public.themes;
create policy "Authenticated write themes"
  on public.themes for all
  to authenticated
  using (true)
  with check (true);

insert into public.themes (id, preset_name, primary_color, secondary_color, bg_color, card_bg_color, is_active)
values ('default', 'Orange & Blue (Default)', '#123D70', '#E87519', '#FFFFFF', '#DCE6EF', true)
on conflict (id) do nothing;
