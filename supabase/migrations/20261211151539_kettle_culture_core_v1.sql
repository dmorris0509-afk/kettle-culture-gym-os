-- Kettle Culture core persistence v1.
-- Isolated public-schema namespace; no changes to existing keepers objects.
create table public.kc_athlete_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default 'My Intelligence Athlete'
    check (char_length(btrim(display_name)) between 1 and 48),
  intelligence_system_name text not null default ''
    check (char_length(intelligence_system_name) <= 80),
  profile_public boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.kc_training_records (
  id uuid primary key default gen_random_uuid(),
  athlete_id uuid not null references auth.users(id) on delete cascade,
  record_type text not null default 'workout'
    check (record_type in ('workout', 'spotter_assist')),
  room_id text not null
    check (room_id in ('weight', 'exercise', 'spotter', 'arena', 'rec', 'recovery')),
  workout_name text not null
    check (char_length(btrim(workout_name)) between 1 and 120),
  details text not null default ''
    check (char_length(details) <= 1000),
  xp_awarded smallint generated always as (
    case
      when record_type = 'spotter_assist' then 10
      when room_id = 'weight' then 20
      when room_id = 'exercise' then 15
      when room_id = 'spotter' then 20
      when room_id = 'arena' then 25
      when room_id = 'rec' then 15
      when room_id = 'recovery' then 20
      else 0
    end
  ) stored,
  created_at timestamptz not null default now(),
  constraint kc_spotter_room_consistency
    check (record_type <> 'spotter_assist' or room_id = 'spotter')
);

create index kc_training_records_athlete_created_idx
  on public.kc_training_records (athlete_id, created_at desc);

alter table public.kc_athlete_profiles enable row level security;
alter table public.kc_athlete_profiles force row level security;
alter table public.kc_training_records enable row level security;
alter table public.kc_training_records force row level security;

create policy kc_profile_select_own on public.kc_athlete_profiles
  for select to authenticated
  using ((select auth.uid()) = id);

create policy kc_profile_insert_own on public.kc_athlete_profiles
  for insert to authenticated
  with check ((select auth.uid()) = id);

create policy kc_profile_update_own on public.kc_athlete_profiles
  for update to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

create policy kc_training_select_own on public.kc_training_records
  for select to authenticated
  using ((select auth.uid()) = athlete_id);

create policy kc_training_insert_own on public.kc_training_records
  for insert to authenticated
  with check ((select auth.uid()) = athlete_id);

revoke all on public.kc_athlete_profiles from anon;
revoke all on public.kc_training_records from anon;
grant select, insert, update on public.kc_athlete_profiles to authenticated;
grant select, insert on public.kc_training_records to authenticated;
