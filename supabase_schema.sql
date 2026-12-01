-- Run this in your Supabase SQL Editor (https://supabase.com/dashboard/project/fcnnymmrfhfxyowidqzq/sql)

create table if not exists public.hair_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  hair_type text default '3B',
  porosity text default 'Medium',
  scalp text default 'Balanced',
  goal text default 'Growth & Length Retention',
  purchased_regular boolean default false,
  purchased_exclusive boolean default false,
  updated_at timestamptz default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  items jsonb not null,
  total_amount numeric not null,
  created_at timestamptz default now()
);

-- Enable Row Level Security
alter table public.hair_profiles enable row level security;
alter table public.orders enable row level security;

-- Policies: Users can only read/write their own data
create policy "Users manage own hair profile"
  on public.hair_profiles
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users view and create own orders"
  on public.orders
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
