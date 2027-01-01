-- Das Decor: Role-Based Admin Approval (No OTP required)
-- Run this once in Supabase -> SQL Editor -> New query -> Run

do $$
begin
  if exists (
    select 1 from information_schema.table_constraints
    where table_name = 'profiles' and constraint_type = 'CHECK' and constraint_name like '%role%'
  ) then
    execute (
      select 'alter table public.profiles drop constraint ' || quote_ident(constraint_name)
      from information_schema.table_constraints
      where table_name = 'profiles' and constraint_type = 'CHECK' and constraint_name like '%role%'
      limit 1
    );
  end if;
end $$;

alter table public.profiles
  add constraint profiles_role_check
  check (role in ('owner', 'admin', 'manager', 'store', 'driver', 'worker'));

create or replace function public.request_team_access(p_name text default '')
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_biz uuid;
  v_email text;
begin
  if v_uid is null then
    raise exception 'Not authenticated';
  end if;

  if exists (select 1 from public.profiles where id = v_uid) then
    return true;
  end if;

  select id into v_biz from public.businesses order by created_at desc limit 1;
  if v_biz is null then
    raise exception 'No business exists yet. Please ask the Owner to create the business first.';
  end if;

  select email into v_email from auth.users where id = v_uid;

  insert into public.profiles (id, business_id, name, email, role, status)
  values (v_uid, v_biz, coalesce(nullif(trim(p_name), ''), v_email), v_email, 'worker', 'pending');

  return true;
end;
$$;

grant execute on function public.request_team_access(text) to authenticated;

create or replace function public.is_owner()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid()
      and status = 'approved'
      and role in ('owner', 'admin')
  );
$$;
