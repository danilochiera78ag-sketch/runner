-- DevelopeX Running
-- Eseguire nel SQL Editor di Supabase se il progetto esiste già.
-- Crea lo storico corse e l'identificativo usato per non duplicare
-- una corsa salvata offline e poi sincronizzata.

create table if not exists public.developex_running_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  client_session_id uuid,
  started_at timestamptz not null,
  duration_seconds integer not null check (duration_seconds >= 0),
  distance_km numeric(10,4) not null check (distance_km >= 0),
  calories integer not null default 0 check (calories >= 0),
  average_speed_kmh numeric(7,2) not null default 0 check (average_speed_kmh >= 0),
  average_pace text not null default '--:--',
  max_speed_kmh numeric(7,2) not null default 0 check (max_speed_kmh >= 0),
  weight_kg numeric(5,2) not null check (weight_kg between 30 and 250),
  route jsonb not null default '[]'::jsonb check (jsonb_typeof(route) = 'array'),
  created_at timestamptz not null default now()
);

alter table public.developex_running_sessions
  add column if not exists client_session_id uuid;

comment on table public.developex_running_sessions is
  'Allenamenti di corsa registrati con DevelopeX Running.';
comment on column public.developex_running_sessions.route is
  'Coordinate GPS del percorso: array JSON di lat, lng, at, accuracy.';
comment on column public.developex_running_sessions.client_session_id is
  'Identificativo locale della corsa, usato per una sincronizzazione senza duplicati.';

create index if not exists developex_running_sessions_user_started_idx
  on public.developex_running_sessions (user_id, started_at desc);

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'developex_running_sessions_user_client_unique'
      and conrelid = 'public.developex_running_sessions'::regclass
  ) then
    alter table public.developex_running_sessions
      add constraint developex_running_sessions_user_client_unique
      unique (user_id, client_session_id);
  end if;
end $$;

alter table public.developex_running_sessions enable row level security;

grant select, insert, delete on public.developex_running_sessions to authenticated;
revoke all on public.developex_running_sessions from anon;

drop policy if exists "Users read own running sessions" on public.developex_running_sessions;
drop policy if exists "Users add own running sessions" on public.developex_running_sessions;
drop policy if exists "Users delete own running sessions" on public.developex_running_sessions;

create policy "Users read own running sessions"
  on public.developex_running_sessions
  for select to authenticated
  using (auth.uid() = user_id);

create policy "Users add own running sessions"
  on public.developex_running_sessions
  for insert to authenticated
  with check (auth.uid() = user_id);

create policy "Users delete own running sessions"
  on public.developex_running_sessions
  for delete to authenticated
  using (auth.uid() = user_id);
