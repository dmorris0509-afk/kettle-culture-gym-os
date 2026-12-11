-- Restrict updates to workflow status fields only.
revoke update on public.kc_spotter_requests from authenticated;
grant update (status) on public.kc_spotter_requests to authenticated;
revoke update on public.kc_spotter_reviews from authenticated;
grant update (status, confirmed_at) on public.kc_spotter_reviews to authenticated;
