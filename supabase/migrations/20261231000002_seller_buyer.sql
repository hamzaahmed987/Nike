-- Buyer / seller marketplace: roles on profiles, seller-owned products.
alter table public.profiles
  add column if not exists role text not null default 'buyer'
  check (role in ('buyer','seller')),
  add column if not exists shop_name text;

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid references auth.users (id) on delete set null,
  seller_name text not null default 'Nike Store',
  name text not null,
  category text not null default 'Men''s Shoes',
  description text not null default '',
  price integer not null check (price >= 0),
  inventory integer not null default 0 check (inventory >= 0),
  status text not null default 'Just In',
  colors text[] not null default '{}',
  image_url text,
  sanity_id text unique,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists products_seller_idx on public.products (seller_id);
create index if not exists products_category_idx on public.products (category);

alter table public.products enable row level security;

drop policy if exists "products_public_read" on public.products;
create policy "products_public_read" on public.products
  for select to anon, authenticated using (is_active = true);

drop policy if exists "products_seller_insert" on public.products;
create policy "products_seller_insert" on public.products
  for insert to authenticated with check (auth.uid() = seller_id);

drop policy if exists "products_seller_update" on public.products;
create policy "products_seller_update" on public.products
  for update to authenticated
  using (auth.uid() = seller_id) with check (auth.uid() = seller_id);

drop policy if exists "products_seller_delete" on public.products;
create policy "products_seller_delete" on public.products
  for delete to authenticated using (auth.uid() = seller_id);

-- Order items remember which seller sold them.
alter table public.order_items
  add column if not exists seller_id uuid,
  add column if not exists seller_name text;
