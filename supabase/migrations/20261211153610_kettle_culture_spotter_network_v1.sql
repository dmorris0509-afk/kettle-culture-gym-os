-- Shared Spotter Network v1.
create table public.kc_spotter_requests (
  id uuid primary key default gen_random_uuid(),
  athlete_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(btrim(title)) between 1 and 100),
  context text not null check (char_length(btrim(context)) between 1 and 2000),
  status text not null default 'open' check (status in ('open','closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index kc_spotter_requests_status_created_idx on public.kc_spotter_requests (status, created_at desc);
create table public.kc_spotter_reviews (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null references public.kc_spotter_requests(id) on delete cascade,
  reviewer_id uuid not null references auth.users(id) on delete cascade,
  strength text not null check (char_length(btrim(strength)) between 1 and 500),
  gap text not null check (char_length(btrim(gap)) between 1 and 500),
  suggestion text not null check (char_length(btrim(suggestion)) between 1 and 1000),
  status text not null default 'pending' check (status in ('pending','confirmed','not_useful')),
  created_at timestamptz not null default now(),
  confirmed_at timestamptz,
  constraint kc_spotter_review_unique_per_member unique (request_id, reviewer_id)
);
create index kc_spotter_reviews_request_created_idx on public.kc_spotter_reviews (request_id, created_at desc);
alter table public.kc_spotter_requests enable row level security;
alter table public.kc_spotter_requests force row level security;
alter table public.kc_spotter_reviews enable row level security;
alter table public.kc_spotter_reviews force row level security;
create policy kc_spotter_requests_read_open_or_own on public.kc_spotter_requests for select to authenticated using (status = 'open' or (select auth.uid()) = athlete_id);
create policy kc_spotter_requests_insert_own on public.kc_spotter_requests for insert to authenticated with check ((select auth.uid()) = athlete_id);
create policy kc_spotter_requests_update_own on public.kc_spotter_requests for update to authenticated using ((select auth.uid()) = athlete_id) with check ((select auth.uid()) = athlete_id);
create policy kc_spotter_reviews_read_participants on public.kc_spotter_reviews for select to authenticated using ((select auth.uid()) = reviewer_id or exists (select 1 from public.kc_spotter_requests r where r.id = request_id and r.athlete_id = (select auth.uid())));
create policy kc_spotter_reviews_insert_as_peer on public.kc_spotter_reviews for insert to authenticated with check ((select auth.uid()) = reviewer_id and exists (select 1 from public.kc_spotter_requests r where r.id = request_id and r.status = 'open' and r.athlete_id <> (select auth.uid())));
create policy kc_spotter_reviews_confirm_by_request_owner on public.kc_spotter_reviews for update to authenticated using (exists (select 1 from public.kc_spotter_requests r where r.id = request_id and r.athlete_id = (select auth.uid()))) with check (exists (select 1 from public.kc_spotter_requests r where r.id = request_id and r.athlete_id = (select auth.uid())));
revoke all on public.kc_spotter_requests from anon;
revoke all on public.kc_spotter_reviews from anon;
grant select, insert, update on public.kc_spotter_requests to authenticated;
grant select, insert, update on public.kc_spotter_reviews to authenticated;
