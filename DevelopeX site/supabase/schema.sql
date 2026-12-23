create table if not exists public.developex_member_workout_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  workout_date date not null,
  level text not null check (level in ('foundation', 'progression', 'advanced')),
  completed boolean not null default false,
  calories integer check (calories is null or calories >= 0),
  weight_kg numeric check (weight_kg is null or weight_kg between 20 and 300),
  duration_minutes integer check (duration_minutes is null or duration_minutes between 1 and 300),
  note text not null default '',
  created_at timestamptz not null default now(),
  constraint developex_member_workout_sessions_user_date_level_unique unique (user_id, workout_date, level)
);

alter table public.developex_member_workout_sessions enable row level security;

grant select, insert, update, delete on public.developex_member_workout_sessions to authenticated;

create policy "Users read own workout sessions"
  on public.developex_member_workout_sessions for select to authenticated
  using (auth.uid() = user_id);

create policy "Users add own workout sessions"
  on public.developex_member_workout_sessions for insert to authenticated
  with check (auth.uid() = user_id);

create policy "Users update own workout sessions"
  on public.developex_member_workout_sessions for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users delete own workout sessions"
  on public.developex_member_workout_sessions for delete to authenticated
  using (auth.uid() = user_id);

create table if not exists public.developex_member_progress_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  entry_type text not null check (entry_type in ('measurement', 'record')),
  label text not null check (char_length(label) between 1 and 80),
  value numeric not null check (value > 0),
  unit text not null check (unit in ('kg', 'cm', 'reps', 'sec')),
  recorded_on date not null default current_date,
  created_at timestamptz not null default now()
);

create table if not exists public.developex_member_casa_training_calendar (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  activity_date date not null,
  activity_type text not null check (activity_type in ('training', 'recovery')),
  duration_minutes integer not null default 0 check (duration_minutes between 0 and 300),
  effort text not null default 'recupero' check (effort in ('leggero', 'moderato', 'alto', 'massimale', 'recupero')),
  note text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint developex_member_casa_calendar_user_date_unique unique (user_id, activity_date)
);

alter table public.developex_member_casa_training_calendar enable row level security;
grant select, insert, update, delete on public.developex_member_casa_training_calendar to authenticated;

create policy "Users read own casa calendar"
  on public.developex_member_casa_training_calendar for select to authenticated
  using (auth.uid() = user_id);

create policy "Users add own casa calendar"
  on public.developex_member_casa_training_calendar for insert to authenticated
  with check (auth.uid() = user_id);

create policy "Users update own casa calendar"
  on public.developex_member_casa_training_calendar for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users delete own casa calendar"
  on public.developex_member_casa_training_calendar for delete to authenticated
  using (auth.uid() = user_id);

create index if not exists developex_member_progress_entries_user_date_idx
  on public.developex_member_progress_entries (user_id, recorded_on desc);

alter table public.developex_member_progress_entries enable row level security;

grant select, insert, delete on public.developex_member_progress_entries to authenticated;

create policy "Users read own progress entries"
  on public.developex_member_progress_entries for select to authenticated
  using (auth.uid() = user_id);

create policy "Users add own progress entries"
  on public.developex_member_progress_entries for insert to authenticated
  with check (auth.uid() = user_id);

create policy "Users delete own progress entries"
  on public.developex_member_progress_entries for delete to authenticated
  using (auth.uid() = user_id);

create or replace function public.developex_registered_user_count()
returns bigint
language sql
stable
security definer
set search_path = ''
as $function$
  select count(*)::bigint
  from auth.users
  where email_confirmed_at is not null;
$function$;

revoke all on function public.developex_registered_user_count() from public;
grant execute on function public.developex_registered_user_count() to anon, authenticated;

create or replace function public.developex_delete_current_account()
returns void
language plpgsql
security definer
set search_path = ''
as $function$
begin
  if auth.uid() is null then
    raise exception 'Authentication required';
  end if;

  delete from auth.users
  where id = auth.uid();
end;
$function$;

revoke all on function public.developex_delete_current_account() from public;
grant execute on function public.developex_delete_current_account() to authenticated;

create table if not exists public.developex_running_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  client_session_id uuid,
  title text not null default '',
  notes text not null default '',
  started_at timestamptz not null,
  duration_seconds integer not null check (duration_seconds >= 0),
  distance_km numeric(10,4) not null check (distance_km >= 0),
  calories integer not null default 0 check (calories >= 0),
  average_speed_kmh numeric(7,2) not null default 0 check (average_speed_kmh >= 0),
  average_pace text not null default '--:--',
  max_speed_kmh numeric(7,2) not null default 0 check (max_speed_kmh >= 0),
  weight_kg numeric(5,2) not null check (weight_kg between 30 and 250),
  route jsonb not null default '[]'::jsonb check (jsonb_typeof(route) = 'array'),
  splits jsonb not null default '[]'::jsonb check (jsonb_typeof(splits) = 'array'),
  created_at timestamptz not null default now(),
  constraint developex_running_sessions_user_client_unique unique (user_id, client_session_id)
);

comment on table public.developex_running_sessions is
  'Allenamenti di corsa registrati con DevelopeX Running.';
comment on column public.developex_running_sessions.route is
  'Coordinate GPS del percorso: array JSON di lat, lng, at, accuracy.';
comment on column public.developex_running_sessions.splits is
  'Passaggi intermedi per chilometro: array JSON di { km, seconds, pace }.';
comment on column public.developex_running_sessions.client_session_id is
  'Identificativo locale della corsa, usato per una sincronizzazione senza duplicati.';

create index if not exists developex_running_sessions_user_started_idx
  on public.developex_running_sessions (user_id, started_at desc);

create index if not exists developex_running_sessions_started_idx
  on public.developex_running_sessions (started_at desc);

alter table public.developex_running_sessions enable row level security;

grant select, insert, update, delete on public.developex_running_sessions to authenticated;

create policy "Users read own running sessions"
  on public.developex_running_sessions for select to authenticated
  using (auth.uid() = user_id);

create policy "Users add own running sessions"
  on public.developex_running_sessions for insert to authenticated
  with check (auth.uid() = user_id);

create policy "Users update own running sessions"
  on public.developex_running_sessions for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users delete own running sessions"
  on public.developex_running_sessions for delete to authenticated
  using (auth.uid() = user_id);

create table if not exists public.developex_runner_profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default '' check (char_length(display_name) <= 40),
  weight_kg numeric(5,2) not null default 70 check (weight_kg between 30 and 250),
  weekly_goal_km numeric(6,2) not null default 15 check (weekly_goal_km between 1 and 500),
  monthly_goal_km numeric(6,2) not null default 60 check (monthly_goal_km between 1 and 2000),
  single_goal_km numeric(6,2) not null default 5 check (single_goal_km between 1 and 100),
  pace_goal_seconds integer not null default 360 check (pace_goal_seconds between 180 and 900),
  show_on_leaderboard boolean not null default true,
  updated_at timestamptz not null default now()
);

alter table public.developex_runner_profiles enable row level security;
grant select, insert, update, delete on public.developex_runner_profiles to authenticated;

create policy "Users read own runner profile"
  on public.developex_runner_profiles for select to authenticated
  using (auth.uid() = user_id);

create policy "Users add own runner profile"
  on public.developex_runner_profiles for insert to authenticated
  with check (auth.uid() = user_id);

create policy "Users update own runner profile"
  on public.developex_runner_profiles for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users delete own runner profile"
  on public.developex_runner_profiles for delete to authenticated
  using (auth.uid() = user_id);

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