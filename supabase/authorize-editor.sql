-- Run in the Supabase SQL Editor once per family member.
-- Replace the placeholder here in the dashboard, not in the repository.
insert into private.store_editors (user_id)
select u.id from auth.users u
where u.id = 'PASTE-USER-UID-HERE'::uuid
  and u.email_confirmed_at is not null
  and exists (
    select 1 from auth.identities i
    where i.user_id = u.id and i.provider = 'google'
  )
  and (select relrowsecurity from pg_class where oid = 'public.catalog_overrides'::regclass)
on conflict (user_id) do nothing;

select u.email, 'Editor' as access
from private.store_editors e join auth.users u on u.id = e.user_id;
