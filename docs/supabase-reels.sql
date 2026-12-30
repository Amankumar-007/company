-- Creates everything the Reels page needs: a "reels" table and a "reels" storage
-- bucket for the video files. NOT applied automatically: replace the email below,
-- then run it all in Supabase → SQL Editor. Safe to run again.
--
-- Add reels in either place:
--   * Admin panel → Reels (uploads the video and makes the cover for you), or
--   * Supabase: Storage → reels → upload the video, then Table Editor → reels →
--     Insert row, with the file's name (e.g. my-reel.mp4) in "video".
begin;

-- Who may add reels: the same email you use for the admin panel.
-- Not used when docs/supabase-policies.sql already created is_site_admin().
do $do$
declare
  admin_email text := 'you@example.com';  -- <-- put your admin email here
begin
  if to_regprocedure('public.is_site_admin()') is null then
    if admin_email like '%@example.com' then
      raise exception 'Replace the example email near the top of this script with your admin email, then run it again.';
    end if;
    execute format($f$
      create function public.is_site_admin() returns boolean
      language sql stable set search_path = '' as
      $body$ select lower(coalesce(auth.jwt() ->> 'email', '')) = %L $body$
    $f$, lower(trim(admin_email)));
  end if;
end $do$;

create table if not exists public.reels (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  title text not null,
  caption text not null default '',
  video text not null,                          -- file name in the bucket, or a full https address
  poster text not null default '',              -- cover image, same format (optional)
  sort_order integer not null default 0,        -- lower numbers come first
  is_published boolean not null default true    -- untick to hide a reel
);

alter table public.reels enable row level security;
drop policy if exists "public reads published reels" on public.reels;
drop policy if exists "admin manages reels" on public.reels;
create policy "public reads published reels" on public.reels for select using (is_published);
create policy "admin manages reels" on public.reels for all
  using (public.is_site_admin()) with check (public.is_site_admin());
grant select on public.reels to anon, authenticated;
grant insert, update, delete on public.reels to authenticated;

-- Public bucket: anyone can watch, only the admin can add or delete. 50 MB is the
-- largest file Supabase's free plan accepts.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('reels', 'reels', true, 52428800, array['video/mp4', 'video/webm', 'image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "admin manages reel files" on storage.objects;
create policy "admin manages reel files" on storage.objects for all to authenticated
  using (bucket_id = 'reels' and public.is_site_admin())
  with check (bucket_id = 'reels' and public.is_site_admin());

commit;
