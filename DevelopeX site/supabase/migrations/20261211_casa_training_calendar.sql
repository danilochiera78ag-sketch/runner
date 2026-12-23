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
