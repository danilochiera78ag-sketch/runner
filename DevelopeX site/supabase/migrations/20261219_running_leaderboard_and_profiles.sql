-- DevelopeX Running: Profili runner, split km e classifica pubblica sicura
-- Eseguire nel SQL Editor di Supabase (idempotente: sicuro anche se rieseguito).
-- Prerequisito: aver eseguito 20261219_running_sessions.sql o schema.sql.

-- 1. Colonne aggiuntive per la tabella corse (titolo, note, split al km)
alter table public.developex_running_sessions
  add column if not exists title text not null default '',
  add column if not exists notes text not null default '',
  add column if not exists splits jsonb not null default '[]'::jsonb;

comment on column public.developex_running_sessions.splits is
  'Passaggi intermedi per chilometro: array JSON di { km, seconds, pace }.';

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'developex_running_sessions_splits_is_array'
      and conrelid = 'public.developex_running_sessions'::regclass
  ) then
    alter table public.developex_running_sessions
      add constraint developex_running_sessions_splits_is_array
      check (jsonb_typeof(splits) = 'array');
  end if;
end $$;

create index if not exists developex_running_sessions_started_idx
  on public.developex_running_sessions (started_at desc);

grant update on public.developex_running_sessions to authenticated;

drop policy if exists "Users update own running sessions" on public.developex_running_sessions;
create policy "Users update own running sessions"
  on public.developex_running_sessions
  for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 2. Profilo preferenze runner (peso kcal, obiettivo settimanale, nome classifica)
create table if not exists public.developex_runner_profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default '' check (char_length(display_name) <= 40),
  weight_kg numeric(5,2) not null default 70 check (weight_kg between 30 and 250),
  weekly_goal_km numeric(6,2) not null default 15 check (weekly_goal_km between 1 and 500),
  show_on_leaderboard boolean not null default true,
  updated_at timestamptz not null default now()
);

comment on table public.developex_runner_profiles is
  'Preferenze personali DevelopeX Running (peso per kcal, obiettivo settimanale, visibilità classifica).';

alter table public.developex_runner_profiles enable row level security;

grant select, insert, update, delete on public.developex_runner_profiles to authenticated;
revoke all on public.developex_runner_profiles from anon;

drop policy if exists "Users read own runner profile" on public.developex_runner_profiles;
drop policy if exists "Users add own runner profile" on public.developex_runner_profiles;
drop policy if exists "Users update own runner profile" on public.developex_runner_profiles;
drop policy if exists "Users delete own runner profile" on public.developex_runner_profiles;

create policy "Users read own runner profile"
  on public.developex_runner_profiles
  for select to authenticated
  using (auth.uid() = user_id);

create policy "Users add own runner profile"
  on public.developex_runner_profiles
  for insert to authenticated
  with check (auth.uid() = user_id);

create policy "Users update own runner profile"
  on public.developex_runner_profiles
  for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users delete own runner profile"
  on public.developex_runner_profiles
  for delete to authenticated
  using (auth.uid() = user_id);

-- 3. Funzione RPC sicura per la classifica nella homepage e in Running.
-- Espone SOLO dati aggregati e nome pubblico scelto/profilo:
-- mai email, mai user_id, mai coordinate GPS del percorso.
create or replace function public.developex_running_leaderboard(
  p_period text default 'all',
  p_limit integer default 20
)
returns table (
  rank bigint,
  display_name text,
  total_distance_km numeric,
  total_sessions bigint,
  total_duration_seconds bigint,
  total_calories bigint,
  best_speed_kmh numeric,
  last_run_at timestamptz,
  is_current_user boolean
)
language sql
stable
security definer
set search_path = ''
as $function$
  with bounds as (
    select
      case
        when p_period = 'week' then now() - interval '7 days'
        when p_period = 'month' then now() - interval '30 days'
        else '-infinity'::timestamptz
      end as since_at,
      least(greatest(coalesce(p_limit, 20), 1), 50) as max_rows
  ),
  aggregated as (
    select
      s.user_id,
      round(sum(s.distance_km)::numeric, 2) as total_distance_km,
      count(*)::bigint as total_sessions,
      sum(s.duration_seconds)::bigint as total_duration_seconds,
      sum(s.calories)::bigint as total_calories,
      round(max(s.max_speed_kmh)::numeric, 1) as best_speed_kmh,
      max(s.started_at) as last_run_at
    from public.developex_running_sessions s
    cross join bounds b
    where s.started_at >= b.since_at
    group by s.user_id
    having sum(s.distance_km) > 0
  ),
  ranked as (
    select
      row_number() over (
        order by a.total_distance_km desc, a.total_sessions desc, a.total_duration_seconds asc
      )::bigint as rank,
      coalesce(
        nullif(btrim(rp.display_name), ''),
        nullif(btrim(u.raw_user_meta_data->>'full_name'), ''),
        nullif(btrim(u.raw_user_meta_data->>'name'), ''),
        'Runner ' || upper(left(md5(u.id::text), 4))
      ) as display_name,
      a.total_distance_km,
      a.total_sessions,
      a.total_duration_seconds,
      a.total_calories,
      a.best_speed_kmh,
      a.last_run_at,
      (auth.uid() is not null and a.user_id = auth.uid()) as is_current_user
    from aggregated a
    join auth.users u on u.id = a.user_id
    left join public.developex_runner_profiles rp on rp.user_id = a.user_id
    where coalesce(rp.show_on_leaderboard, true) = true
  )
  select
    r.rank,
    r.display_name,
    r.total_distance_km,
    r.total_sessions,
    r.total_duration_seconds,
    r.total_calories,
    r.best_speed_kmh,
    r.last_run_at,
    r.is_current_user
  from ranked r
  cross join bounds b
  order by r.rank asc
  limit (select max_rows from bounds);
$function$;

revoke all on function public.developex_running_leaderboard(text, integer) from public;
grant execute on function public.developex_running_leaderboard(text, integer) to anon, authenticated;
