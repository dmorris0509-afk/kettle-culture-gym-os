-- Remove broad default privileges; grant only workflow-specific capabilities.
revoke all on public.kc_spotter_requests from anon, authenticated;
revoke all on public.kc_spotter_reviews from anon, authenticated;
grant select, insert on public.kc_spotter_requests to authenticated;
grant update (status) on public.kc_spotter_requests to authenticated;
grant select, insert on public.kc_spotter_reviews to authenticated;
grant update (status, confirmed_at) on public.kc_spotter_reviews to authenticated;
