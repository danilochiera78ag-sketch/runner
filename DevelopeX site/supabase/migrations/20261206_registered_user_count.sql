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