-- Migration: Initialize SafeBite AI Schema version 1.0.0
-- Created: 2026-06-10

BEGIN;

-- Run base schema initialization
SELECT 'Starting Migration 20260610000000_init_safebite.sql' as status;

-- Ensure public.users exists
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Ensure public.profiles exists
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE UNIQUE NOT NULL,
  age INTEGER DEFAULT 30 NOT NULL,
  gender TEXT DEFAULT 'other' NOT NULL,
  weight DOUBLE PRECISION DEFAULT 70.0 NOT NULL,
  height DOUBLE PRECISION DEFAULT 170.0 NOT NULL,
  fitness_goal TEXT DEFAULT 'clean_eating' NOT NULL,
  diabetes BOOLEAN DEFAULT FALSE NOT NULL,
  hypertension BOOLEAN DEFAULT FALSE NOT NULL,
  allergies TEXT[] DEFAULT '{}'::TEXT[] NOT NULL,
  dietary_preferences TEXT[] DEFAULT '{}'::TEXT[] NOT NULL,
  language TEXT DEFAULT 'en' NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Ensure public.family_members exists
CREATE TABLE IF NOT EXISTS public.family_members (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  relation TEXT NOT NULL,
  allergies TEXT[] DEFAULT '{}'::TEXT[] NOT NULL,
  dietary_preferences TEXT[] DEFAULT '{}'::TEXT[] NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Ensure public.food_scans exists
CREATE TABLE IF NOT EXISTS public.food_scans (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE Set Null,
  product_name TEXT NOT NULL,
  brand TEXT,
  barcode TEXT,
  scan_date TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  image TEXT,
  safety_score INTEGER DEFAULT 100 NOT NULL,
  nutrition_score INTEGER DEFAULT 100 NOT NULL,
  compatibility_score INTEGER DEFAULT 100 NOT NULL,
  allergens_detected TEXT[] DEFAULT '{}'::TEXT[] NOT NULL,
  dietary_badges TEXT[] DEFAULT '{}'::TEXT[] NOT NULL,
  calories DOUBLE PRECISION DEFAULT 0.0 NOT NULL,
  protein DOUBLE PRECISION DEFAULT 0.0 NOT NULL,
  carbs DOUBLE PRECISION DEFAULT 0.0 NOT NULL,
  fat DOUBLE PRECISION DEFAULT 0.0 NOT NULL,
  sugar DOUBLE PRECISION DEFAULT 0.0 NOT NULL,
  sodium DOUBLE PRECISION DEFAULT 0.0 NOT NULL,
  fiber DOUBLE PRECISION DEFAULT 0.0,
  ingredients JSONB NOT NULL,
  risks_explained TEXT[] DEFAULT '{}'::TEXT[] NOT NULL,
  warnings TEXT[] DEFAULT '{}'::TEXT[] NOT NULL,
  sustainability_score INTEGER DEFAULT 50 NOT NULL,
  carbon_footprint TEXT DEFAULT '0.5kg CO2e' NOT NULL,
  alternatives JSONB NOT NULL,
  fssai_compliant BOOLEAN DEFAULT TRUE NOT NULL,
  fssai_license_found BOOLEAN DEFAULT FALSE NOT NULL,
  fssai_details TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Ensure public.notifications exists
CREATE TABLE IF NOT EXISTS public.notifications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  type TEXT DEFAULT 'info' NOT NULL,
  read BOOLEAN DEFAULT FALSE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Ensure public.recall_alerts exists
CREATE TABLE IF NOT EXISTS public.recall_alerts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  product_name TEXT NOT NULL,
  brand TEXT NOT NULL,
  reason TEXT NOT NULL,
  date TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  severity TEXT DEFAULT 'medium' NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Ensure public.community_reviews exists
CREATE TABLE IF NOT EXISTS public.community_reviews (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  product_name TEXT NOT NULL,
  rating INTEGER DEFAULT 5 NOT NULL,
  comment TEXT NOT NULL,
  date TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Add Indexing
CREATE INDEX IF NOT EXISTS idx_mig_family_user ON public.family_members(user_id);
CREATE INDEX IF NOT EXISTS idx_mig_scans_user ON public.food_scans(user_id);
CREATE INDEX IF NOT EXISTS idx_mig_scans_barcode ON public.food_scans(barcode);
CREATE INDEX IF NOT EXISTS idx_mig_notif_user_read ON public.notifications(user_id, read);
CREATE INDEX IF NOT EXISTS idx_mig_reviews_product ON public.community_reviews(product_name);

-- Turn on Row Level Security
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.family_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.food_scans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.recall_alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.community_reviews ENABLE ROW LEVEL SECURITY;

-- Safety Policy Bindings
DROP POLICY IF EXISTS "Users view self" ON public.users;
CREATE POLICY "Users view self" ON public.users FOR SELECT USING (auth.uid() = id);

DROP POLICY IF EXISTS "Profiles view owner" ON public.profiles;
CREATE POLICY "Profiles view owner" ON public.profiles FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Profiles update owner" ON public.profiles;
CREATE POLICY "Profiles update owner" ON public.profiles FOR UPDATE USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Profiles insert owner" ON public.profiles;
CREATE POLICY "Profiles insert owner" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Family view owner" ON public.family_members;
CREATE POLICY "Family view owner" ON public.family_members FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Family all owner" ON public.family_members;
CREATE POLICY "Family all owner" ON public.family_members FOR ALL USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Food scans view owner" ON public.food_scans;
CREATE POLICY "Food scans view owner" ON public.food_scans FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Food scans insert owner" ON public.food_scans;
CREATE POLICY "Food scans insert owner" ON public.food_scans FOR INSERT WITH CHECK (auth.uid() = user_id OR user_id IS NULL);

DROP POLICY IF EXISTS "Notifications view recipient" ON public.notifications;
CREATE POLICY "Notifications view recipient" ON public.notifications FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Notifications update recipient" ON public.notifications;
CREATE POLICY "Notifications update recipient" ON public.notifications FOR UPDATE USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Recall alerts standard select" ON public.recall_alerts;
CREATE POLICY "Recall alerts standard select" ON public.recall_alerts FOR SELECT USING (true);

DROP POLICY IF EXISTS "Reviews standard select" ON public.community_reviews;
CREATE POLICY "Reviews standard select" ON public.community_reviews FOR SELECT USING (true);

DROP POLICY IF EXISTS "Reviews insert writer" ON public.community_reviews;
CREATE POLICY "Reviews insert writer" ON public.community_reviews FOR INSERT WITH CHECK (auth.uid() = user_id);

COMMIT;
