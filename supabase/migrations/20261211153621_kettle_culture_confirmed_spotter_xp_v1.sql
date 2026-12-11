-- Award spotter XP only when the request owner confirms a peer review.
create or replace function public.kc_award_confirmed_spotter_xp()
returns trigger language plpgsql security definer set search_path = public as $$
declare request_title text;
begin
  if old.status = 'pending' and new.status = 'confirmed' then
    select title into request_title from public.kc_spotter_requests where id = new.request_id;
    insert into public.kc_training_records (athlete_id, record_type, room_id, workout_name, details)
    values (new.reviewer_id, 'spotter_assist', 'spotter', 'Peer-confirmed Spotter Assist', left('Confirmed help on: ' || coalesce(request_title, 'Spotter request'), 1000));
  end if;
  return new;
end;
$$;
revoke all on function public.kc_award_confirmed_spotter_xp() from public, anon, authenticated;
create trigger kc_spotter_review_confirmed_award after update of status on public.kc_spotter_reviews for each row execute function public.kc_award_confirmed_spotter_xp();
