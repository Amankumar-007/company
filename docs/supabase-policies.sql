-- Database rules for the admin panel. NOT applied automatically.
--
-- Why: the Supabase URL and public key are visible to anyone, so these rules,
-- not the website, are what finally protects the data. The website's own checks
-- can't stop someone who talks to Supabase directly.
--
-- How: in Supabase → SQL Editor, run step 1 alone first and keep a copy of what
-- it shows. Then replace the email in step 2 and run the rest.

-- Step 1. What is there now? (reads only)
select c.relname as table_name, c.relrowsecurity as rules_on, p.policyname, p.cmd, p.roles, p.qual, p.with_check
from pg_class c
left join pg_policies p on p.schemaname = 'public' and p.tablename = c.relname
where c.relnamespace = 'public'::regnamespace and c.relname in ('blogs', 'authors', 'contacts');

-- Step 2. Who is an admin? Use the same emails as ADMIN_EMAILS, in lowercase.
begin;

create or replace function public.is_site_admin() returns boolean
language sql stable set search_path = '' as $$
  select lower(coalesce(auth.jwt() ->> 'email', '')) in ('you@example.com')
$$;

-- Step 3. Replace every existing rule on the three tables.
do $$
declare p record;
begin
  for p in select policyname, tablename from pg_policies
           where schemaname = 'public' and tablename in ('blogs', 'authors', 'contacts')
  loop
    execute format('drop policy %I on public.%I', p.policyname, p.tablename);
  end loop;
end $$;

alter table public.blogs enable row level security;
alter table public.authors enable row level security;
alter table public.contacts enable row level security;

-- Visitors: read published posts and authors, and send a contact form. Nothing else.
create policy "public reads published blogs" on public.blogs for select using (status = 'published');
create policy "public reads authors" on public.authors for select using (true);
create policy "public sends contact forms" on public.contacts for insert with check (true);

-- Admins: everything.
create policy "admin manages blogs" on public.blogs for all using (public.is_site_admin()) with check (public.is_site_admin());
create policy "admin manages authors" on public.authors for all using (public.is_site_admin()) with check (public.is_site_admin());
create policy "admin manages contacts" on public.contacts for all using (public.is_site_admin()) with check (public.is_site_admin());

commit;
