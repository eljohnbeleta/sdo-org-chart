-- Phase 3: Authenticated Admin Write Policies & Personnel Photo Storage
-- Run this in your Supabase Dashboard -> SQL Editor.

-- 1. Allow authenticated admins to read all records (including unpublished)
drop policy if exists "Authenticated read all divisions" on public.divisions;
create policy "Authenticated read all divisions"
  on public.divisions for select
  to authenticated
  using (true);

drop policy if exists "Authenticated read all offices" on public.offices;
create policy "Authenticated read all offices"
  on public.offices for select
  to authenticated
  using (true);

drop policy if exists "Authenticated read all sections" on public.sections;
create policy "Authenticated read all sections"
  on public.sections for select
  to authenticated
  using (true);

drop policy if exists "Authenticated read all personnel" on public.personnel;
create policy "Authenticated read all personnel"
  on public.personnel for select
  to authenticated
  using (true);

-- 2. Allow authenticated admins to insert, update, delete
drop policy if exists "Authenticated write divisions" on public.divisions;
create policy "Authenticated write divisions"
  on public.divisions for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated write offices" on public.offices;
create policy "Authenticated write offices"
  on public.offices for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated write sections" on public.sections;
create policy "Authenticated write sections"
  on public.sections for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated write personnel" on public.personnel;
create policy "Authenticated write personnel"
  on public.personnel for all
  to authenticated
  using (true)
  with check (true);

-- 3. Create public storage bucket for personnel photos
insert into storage.buckets (id, name, public)
values ('personnel-photos', 'personnel-photos', true)
on conflict (id) do nothing;

-- Storage policies for personnel-photos
drop policy if exists "Public read personnel photos" on storage.objects;
create policy "Public read personnel photos"
  on storage.objects for select
  using (bucket_id = 'personnel-photos');

drop policy if exists "Authenticated upload personnel photos" on storage.objects;
create policy "Authenticated upload personnel photos"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'personnel-photos');

drop policy if exists "Authenticated update personnel photos" on storage.objects;
create policy "Authenticated update personnel photos"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'personnel-photos');

drop policy if exists "Authenticated delete personnel photos" on storage.objects;
create policy "Authenticated delete personnel photos"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'personnel-photos');
