-- Run once in Supabase > SQL Editor. Safe to re-run.
-- All tables have row-level security on with no policies: only the server (secret key) can read or write them.

create table if not exists public.enquiries (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  type text not null default 'general' check (type in ('general', 'callback', 'appointment')),
  name text not null,
  email text,
  phone text,
  service text,
  preferred_date date,
  message text,
  status text not null default 'new' check (status in ('new', 'contacted', 'closed')),
  notes text
);

create table if not exists public.applications (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text,
  position text,
  message text,
  cv_path text not null,
  status text not null default 'new' check (status in ('new', 'shortlisted', 'rejected', 'hired')),
  notes text
);

-- Who may use /admin. Emails are stored lowercase.
create table if not exists public.staff (
  email text primary key check (email = lower(email)),
  role text not null check (role in ('owner', 'staff')),
  created_at timestamptz not null default now()
);

-- Newsletter sign-ups from the site footer. Listed under Admin > Subscribers; export from Supabase > Table editor when sending a mailing.
create table if not exists public.subscribers (
  email text primary key check (email = lower(email)),
  created_at timestamptz not null default now()
);

alter table public.enquiries enable row level security;
alter table public.applications enable row level security;
alter table public.staff enable row level security;
alter table public.subscribers enable row level security;

-- Newer Supabase projects don't grant API roles access to new tables. Only the server role gets access;
-- the public (anon) and signed-in (authenticated) roles get none.
grant select, insert, update, delete on public.enquiries, public.applications, public.staff, public.subscribers to service_role;

create index if not exists enquiries_status_idx on public.enquiries (status, created_at desc);
create index if not exists applications_status_idx on public.applications (status, created_at desc);

-- Private bucket for CVs, PDFs up to 5 MB.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('cvs', 'cvs', false, 5242880, array['application/pdf'])
on conflict (id) do nothing;

-- First owner: replace the email below with yours (lowercase), then run.
insert into public.staff (email, role) values ('you@example.com', 'owner')
on conflict (email) do update set role = 'owner';
