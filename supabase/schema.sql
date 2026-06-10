-- ========================================================
-- SAFEBITE AI: COMPLETE SUPABASE POSTGRESQL SCHEMA
-- Includes Row Level Security (RLS) and Auth Sync Triggers
-- ========================================================

-- Enable necessary Extensions
create extension if not exists "uuid-ossp";

-- --------------------------------------------------------
-- 1. USERS & PROFILES CONFIGURATION
-- --------------------------------------------------------

-- Public users mirror table (Linked to auth.users)
create table public.users (
  id uuid references auth.users on delete cascade primary key,
  email text unique not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Public profiles table
create table public.profiles (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete cascade unique not null,
  age integer default 30 not null,
  gender text default 'other'::text not null,
  weight double precision default 70.0 not null,
  height double precision default 170.0 not null,
  fitness_goal text default 'clean_eating'::text not null,
  diabetes boolean default false not null,
  hypertension boolean default false not null,
  allergies text[] default '{}'::text[] not null,
  dietary_preferences text[] default '{}'::text[] not null,
  language text default 'en'::text not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS on profiles and users
alter table public.users enable row level security;
alter table public.profiles enable row level security;

-- --------------------------------------------------------
-- 2. FAMILY ACCOUNTS TABLE
-- --------------------------------------------------------
create table public.family_members (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  name text not null,
  relation text not null, -- 'partner' | 'child' | 'parent' | 'other'
  allergies text[] default '{}'::text[] not null,
  dietary_preferences text[] default '{}'::text[] not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.family_members enable row level security;

-- Indexing for rapid profile lookups
create index idx_family_members_user_id on public.family_members(user_id);

-- --------------------------------------------------------
-- 3. FOOD SCANS & ADDITIVES HISTORIES
-- --------------------------------------------------------
create table public.food_scans (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete set null,
  product_name text not null,
  brand text,
  barcode text,
  scan_date timestamp with time zone default timezone('utc'::text, now()) not null,
  image text, -- holds base64 representations or CDN hyperlinks
  safety_score integer default 100 not null,
  nutrition_score integer default 100 not null,
  compatibility_score integer default 100 not null,
  allergens_detected text[] default '{}'::text[] not null,
  dietary_badges text[] default '{}'::text[] not null,
  
  -- Nutrients
  calories double precision default 0.0 not null,
  protein double precision default 0.0 not null,
  carbs double precision default 0.0 not null,
  fat double precision default 0.0 not null,
  sugar double precision default 0.0 not null,
  sodium double precision default 0.0 not null,
  fiber double precision default 0.0,

  -- Dynamic jsonb fields for rich content nested objects
  ingredients jsonb not null, -- contains array of {name, category, description, isAdditive, isPreservative, isColor, purpose}
  risks_explained text[] default '{}'::text[] not null,
  warnings text[] default '{}'::text[] not null,
  sustainability_score integer default 50 not null,
  carbon_footprint text default '0.5kg CO2e'::text not null,
  alternatives jsonb not null, -- [{name, description, safetyScore, nutritionScore}]

  -- FSSAI Compliance fields
  fssai_compliant boolean default true not null,
  fssai_license_found boolean default false not null,
  fssai_details text,
  
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.food_scans enable row level security;

-- High-performance lookup queries
create index idx_food_scans_user_id on public.food_scans(user_id);
create index idx_food_scans_barcode on public.food_scans(barcode);

-- --------------------------------------------------------
-- 4. NOTIFICATIONS SYSTEM
-- --------------------------------------------------------
create table public.notifications (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  title text not null,
  message text not null,
  type text default 'info'::text not null, -- 'recall' | 'warning' | 'alert' | 'info'
  read boolean default false not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.notifications enable row level security;
create index idx_notifications_user_id_read on public.notifications(user_id, read);

-- --------------------------------------------------------
-- 5. RECALL ALERTS & COMMUNITY REVIEWS
-- --------------------------------------------------------
create table public.recall_alerts (
  id uuid default uuid_generate_v4() primary key,
  product_name text not null,
  brand text not null,
  reason text not null,
  date timestamp with time zone default timezone('utc'::text, now()) not null,
  severity text default 'medium'::text not null, -- 'high' | 'medium' | 'low'
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.recall_alerts enable row level security;

create table public.community_reviews (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  product_name text not null,
  rating integer default 5 not null,
  comment text not null,
  date timestamp with time zone default timezone('utc'::text, now()) not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.community_reviews enable row level security;
create index idx_community_reviews_product on public.community_reviews(product_name);


-- ========================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ========================================================

-- Users Table Policies
create policy "Users can view their own record" on public.users
  for select using (auth.uid() = id);

create policy "Users can update their own record" on public.users
  for update using (auth.uid() = id);

-- Profiles Table Policies
create policy "Profiles are viewable by owner" on public.profiles
  for select using (auth.uid() = user_id);

create policy "Profiles can be updated by owner" on public.profiles
  for update using (auth.uid() = user_id);

create policy "Profiles can be inserted by owner" on public.profiles
  for insert with check (auth.uid() = user_id);

-- Family Members Table Policies
create policy "Family members are viewable by owner" on public.family_members
  for select using (auth.uid() = user_id);

create policy "Family members can be modified by owner" on public.family_members
  for all using (auth.uid() = user_id);

-- Food Scans Table Policies
create policy "Food scans are viewable by scanner owner" on public.food_scans
  for select using (auth.uid() = user_id);

create policy "Food scans can be saved by scanner owner" on public.food_scans
  for insert with check (auth.uid() = user_id or user_id is null);

create policy "Food scans can be deleted by scanner owner" on public.food_scans
  for delete using (auth.uid() = user_id);

-- Notifications Table Policies
create policy "Notifications are viewable by recipient" on public.notifications
  for select using (auth.uid() = user_id);

create policy "Notifications can be updated by recipient" on public.notifications
  for update using (auth.uid() = user_id);

-- Recall Alerts Table Policies
create policy "Recall alerts are open to everyone" on public.recall_alerts
  for select using (true);

-- Community Reviews Table Policies
create policy "Reviews are viewable by everyone" on public.community_reviews
  for select using (true);

create policy "Users can post reviews" on public.community_reviews
  for insert with check (auth.uid() = user_id);


-- ========================================================
-- TRIGGERS & PROCEDURES (AUTH SYNC)
-- ========================================================

-- Trigger to automatically create reference user & profile on Supabase Auth Sign-up
create or replace function public.handle_new_user()
returns trigger as $$
begin
  -- Insert into public users
  insert into public.users (id, email)
  values (new.id, new.email);

  -- Insert into public profiles
  insert into public.profiles (user_id, age, gender, language)
  values (new.id, 30, 'other', 'en');

  return new;
end;
$$ language plpgsql security definer;

-- Bind trigger to auth.users
create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
