-- Optional: only if you later switch the Join form to Supabase instead of the local API.
-- The app saves join requests to backend/data/worker_join_requests.json by default.
-- Run in Supabase: SQL Editor → New query → Paste → Run

create table if not exists public.worker_join_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null,
  phone text not null,
  city text not null,
  profession text not null,
  experience_years integer not null check (experience_years >= 0),
  about text not null
);

comment on table public.worker_join_requests is 'Worker join form submissions from the TrustGig app';

alter table public.worker_join_requests enable row level security;

-- Allow anonymous users to insert rows only (typical for public join forms).
-- No SELECT policy for anon → public cannot read rows via PostgREST.
drop policy if exists "worker_join_requests_anon_insert" on public.worker_join_requests;
create policy "worker_join_requests_anon_insert"
  on public.worker_join_requests
  for insert
  to anon
  with check (true);

grant insert on table public.worker_join_requests to anon, authenticated;
