-- SGTVX24 Community backend (Supabase)
-- Run this file in Supabase SQL Editor. Never expose the service_role key in the browser.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique check (char_length(username) between 3 and 24),
  display_name text not null default '',
  avatar_url text,
  bio text not null default '' check (char_length(bio) <= 240),
  created_at timestamptz not null default now()
);

create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  article_slug text not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 2000),
  status text not null default 'pending' check (status in ('pending','published','rejected')),
  created_at timestamptz not null default now()
);

create table if not exists public.news_submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  headline text not null check (char_length(headline) between 5 and 180),
  details text not null check (char_length(details) between 20 and 10000),
  source_url text,
  attachment_path text,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now()
);

create table if not exists public.correction_suggestions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  article_slug text not null,
  explanation text not null check (char_length(explanation) between 10 and 3000),
  evidence_url text,
  status text not null default 'pending' check (status in ('pending','reviewing','accepted','declined')),
  created_at timestamptz not null default now()
);

create table if not exists public.user_reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid references auth.users(id) on delete set null,
  target_type text not null check (target_type in ('comment','profile','submission')),
  target_id uuid not null,
  reason text not null check (char_length(reason) between 5 and 1000),
  status text not null default 'open' check (status in ('open','reviewing','resolved','dismissed')),
  created_at timestamptz not null default now()
);

create or replace function public.create_profile_for_new_user()
returns trigger language plpgsql security definer set search_path = ''
as $$
declare candidate text;
begin
  candidate := coalesce(nullif(new.raw_user_meta_data->>'username',''), 'reader_' || substr(new.id::text,1,8));
  insert into public.profiles (id, username, display_name)
  values (new.id, candidate, coalesce(new.raw_user_meta_data->>'display_name',''))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_profile on auth.users;
create trigger on_auth_user_created_profile
after insert on auth.users
for each row execute procedure public.create_profile_for_new_user();

alter table public.profiles enable row level security;
alter table public.comments enable row level security;
alter table public.news_submissions enable row level security;
alter table public.correction_suggestions enable row level security;
alter table public.user_reports enable row level security;

-- Public profile fields only; auth email addresses are never stored in profiles.
create policy "Profiles are publicly readable" on public.profiles for select using (true);
create policy "Users create own profile" on public.profiles for insert with check (auth.uid() = id);
create policy "Users update own profile" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "Published comments are public" on public.comments for select using (status = 'published' or auth.uid() = user_id);
create policy "Signed-in users submit comments for review" on public.comments for insert to authenticated with check (auth.uid() = user_id and status = 'pending');
create policy "Users can edit own pending comments" on public.comments for update to authenticated using (auth.uid() = user_id and status = 'pending') with check (auth.uid() = user_id and status = 'pending');

create policy "Users view own submissions" on public.news_submissions for select to authenticated using (auth.uid() = user_id);
create policy "Users submit news for review" on public.news_submissions for insert to authenticated with check (auth.uid() = user_id and status = 'pending');

create policy "Users view own correction suggestions" on public.correction_suggestions for select to authenticated using (auth.uid() = user_id);
drop policy if exists "Anyone may submit a correction" on public.correction_suggestions;
create policy "Anyone may submit a correction" on public.correction_suggestions for insert with check (status = 'pending' and (user_id is null or auth.uid() = user_id));

create policy "Users view own reports" on public.user_reports for select to authenticated using (auth.uid() = reporter_id);
create policy "Signed-in users submit reports" on public.user_reports for insert to authenticated with check (auth.uid() = reporter_id and status = 'open');

-- Moderation actions are intentionally not granted to ordinary users.
-- Assign moderators through trusted server-side/admin tooling only; never trust user-editable metadata.
