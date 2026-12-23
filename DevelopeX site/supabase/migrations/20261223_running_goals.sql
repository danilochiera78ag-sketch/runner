-- DevelopeX Running: obiettivi estesi (mensile, corsa singola, passo)
-- Eseguire nel SQL Editor di Supabase dopo le migrazioni Running esistenti.

alter table public.developex_runner_profiles
  add column if not exists monthly_goal_km numeric(6,2) not null default 60
    check (monthly_goal_km between 1 and 2000),
  add column if not exists single_goal_km numeric(6,2) not null default 5
    check (single_goal_km between 1 and 100),
  add column if not exists pace_goal_seconds integer not null default 360
    check (pace_goal_seconds between 180 and 900);
