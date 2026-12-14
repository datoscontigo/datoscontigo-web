-- DatosContigo: esquema inicial (destinos y planes eSIM)
-- Ejecutar completo en Supabase > SQL Editor. Es idempotente.

create extension if not exists pgcrypto;

create table if not exists public.destinations (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique,
  name        text not null,           -- español
  name_pt     text,
  name_en     text,
  region      text not null,
  iso2        char(2),                 -- null para planes regionales
  price_factor numeric(4,2) not null default 1.00, -- factor sobre la tarifa base
  image_url   text,
  is_popular  boolean not null default false,
  sort_order  int not null default 100,
  active      boolean not null default true,
  created_at  timestamptz not null default now()
);

create table if not exists public.plans (
  id             uuid primary key default gen_random_uuid(),
  destination_id uuid not null references public.destinations(id) on delete cascade,
  name           text not null,
  data_gb        numeric(6,2),          -- null = ilimitado
  validity_days  int not null check (validity_days > 0),
  price_usd      numeric(8,2) not null check (price_usd >= 0),
  fair_use       text,                  -- política de uso justo (ilimitados)
  hotspot        boolean not null default true,
  cost_usd       numeric(8,2),          -- costo mayorista (no se expone al público)
  provider_sku   text,                  -- código del plan en el proveedor
  sort_order     int not null default 100,
  active         boolean not null default true,
  created_at     timestamptz not null default now()
);

create index if not exists plans_destination_idx on public.plans(destination_id);

-- Vista pública con el precio mínimo por destino (sin columnas de costo)
create or replace view public.destinations_with_price
with (security_invoker = true) as
select d.slug, d.name, d.name_pt, d.name_en, d.region, d.iso2, d.image_url, d.is_popular, d.sort_order,
       min(p.price_usd) as min_price_usd
from public.destinations d
left join public.plans p on p.destination_id = d.id and p.active
where d.active
group by d.id;

-- Seguridad: lectura pública solo de registros activos; escritura solo con service_role
alter table public.destinations enable row level security;
alter table public.plans enable row level security;

drop policy if exists "destinos activos visibles" on public.destinations;
create policy "destinos activos visibles" on public.destinations
  for select to anon, authenticated using (active);

drop policy if exists "planes activos visibles" on public.plans;
create policy "planes activos visibles" on public.plans
  for select to anon, authenticated using (active);

-- El público no lee costo ni SKU del proveedor
revoke select on public.plans from anon, authenticated;
grant select (id, destination_id, name, data_gb, validity_days, price_usd, fair_use, hotspot, sort_order, active)
  on public.plans to anon, authenticated;
grant select on public.destinations_with_price to anon, authenticated;
