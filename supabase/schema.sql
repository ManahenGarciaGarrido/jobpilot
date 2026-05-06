-- JobPilot · Supabase Schema
-- Run this in your Supabase SQL editor: supabase.com → project → SQL Editor

create table if not exists public.applications (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references auth.users(id) on delete cascade,
  company     text not null,
  position    text not null,
  location    text not null default '',
  status      text not null default 'wishlist'
              check (status in ('wishlist','applied','phone_screen','interview','offer','rejected')),
  salary_min  integer,
  salary_max  integer,
  job_url     text,
  notes       text,
  job_description text,
  ai_match_score  smallint check (ai_match_score between 0 and 100),
  ai_analysis     text,
  applied_at  date,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- Row Level Security: users only see their own rows
alter table public.applications enable row level security;

create policy "Users manage their own applications"
  on public.applications
  for all
  using  (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Auto-update updated_at
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger trg_applications_updated_at
  before update on public.applications
  for each row execute procedure public.set_updated_at();

-- Index for fast per-user queries
create index if not exists applications_user_id_idx on public.applications(user_id);
create index if not exists applications_status_idx  on public.applications(status);
