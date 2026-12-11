-- Idempotency key ensures a confirmed review cannot award XP twice.
alter table public.kc_training_records add column spotter_review_id uuid unique references public.kc_spotter_reviews(id) on delete set null;
create or replace function public.kc_award_confirmed_spotter_xp()
returns trigger language plpgsql security definer set search_path = public as $$
declare request_title text;
begin
  if old.status = 'pending' and new.status = 'confirmed'
     and not exists (select 1 from public.kc_training_records where spotter_review_id = new.id) then
    select title into request_title from public.kc_spotter_requests where id = new.request_id;
    insert into public.kc_training_records (athlete_id, record_type, room_id, workout_name, details, spotter_review_id)
    values (new.reviewer_id, 'spotter_assist', 'spotter', 'Peer-confirmed Spotter Assist', left('Confirmed help on: ' || coalesce(request_title, 'Spotter request'), 1000), new.id);
  end if;
  return new;
end;
$$;
