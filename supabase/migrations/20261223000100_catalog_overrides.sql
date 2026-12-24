-- Only store overrides. Product names, categories and packs remain in the repo.
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

-- Register the three verified Google users here via trusted database access only.
create table private.store_editors (
  user_id uuid primary key references auth.users(id) on delete cascade
);
revoke all on private.store_editors from public, anon, authenticated;

create function private.is_store_editor() returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from private.store_editors where user_id = auth.uid()
  );
$$;
revoke all on function private.is_store_editor() from public, anon, authenticated;
grant usage on schema private to authenticated;
grant execute on function private.is_store_editor() to authenticated;

create table public.catalog_overrides (
  kind text not null check (kind in ('category', 'product', 'pack')),
  item_key text not null check (length(trim(item_key)) between 1 and 150),
  available boolean,
  price_inr integer check (price_inr > 0 and kind = 'pack'),
  primary key (kind, item_key),
  check (available is not null or price_inr is not null)
);

alter table public.catalog_overrides enable row level security;
revoke all on public.catalog_overrides from public, anon, authenticated;
grant select on public.catalog_overrides to anon, authenticated;
grant insert, update (available, price_inr) on public.catalog_overrides to authenticated;

create policy read_storefront on public.catalog_overrides
  for select to anon, authenticated using (true);
create policy add_override on public.catalog_overrides
  for insert to authenticated with check ((select private.is_store_editor()));
create policy edit_override on public.catalog_overrides
  for update to authenticated using ((select private.is_store_editor()))
  with check ((select private.is_store_editor()));

-- Only disclose whether the current signed-in user can edit.
create function public.can_edit_catalog() returns boolean
language sql stable security invoker set search_path = ''
as $$
  select private.is_store_editor();
$$;
revoke all on function public.can_edit_catalog() from public, anon;
grant execute on function public.can_edit_catalog() to authenticated;
