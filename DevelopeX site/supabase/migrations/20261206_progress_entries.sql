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

create index if not exists developex_member_progress_entries_user_date_idx
  on public.developex_member_progress_entries (user_id, recorded_on desc);

alter table public.developex_member_progress_entries enable row level security;

grant select, insert, delete on public.developex_member_progress_entries to authenticated;

drop policy if exists "Users read own progress entries"
  on public.developex_member_progress_entries;
create policy "Users read own progress entries"
  on public.developex_member_progress_entries for select to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Users add own progress entries"
  on public.developex_member_progress_entries;
create policy "Users add own progress entries"
  on public.developex_member_progress_entries for insert to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users delete own progress entries"
  on public.developex_member_progress_entries;
create policy "Users delete own progress entries"
  on public.developex_member_progress_entries for delete to authenticated
  using (auth.uid() = user_id);