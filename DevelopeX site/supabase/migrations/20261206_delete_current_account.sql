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
