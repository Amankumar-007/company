-- Creates the table that stores website leads (contact form, consultation popup and
-- newsletter). NOT applied automatically: run it in Supabase → SQL Editor.
--
-- Without this table every lead depends on one notification email, and the admin
-- panel's Submissions page stays empty. Safe to run again.
--
-- Afterwards run docs/supabase-policies.sql: until then nobody, including the
-- admin panel, can read the saved leads.
begin;

create table if not exists public.contacts (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  project_description text not null,
  services text[] not null default '{}',
  budget text,
  currency text,
  attachments jsonb not null default '[]'::jsonb
);

-- Visitors can send a lead but never read one.
alter table public.contacts enable row level security;
drop policy if exists "public sends contact forms" on public.contacts;
create policy "public sends contact forms" on public.contacts for insert with check (true);

grant insert on public.contacts to anon, authenticated;
grant select, update, delete on public.contacts to authenticated;

commit;
