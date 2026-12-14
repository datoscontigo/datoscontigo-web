-- DatosContigo: esquema inicial (destinos y planes eSIM)
-- Ejecutar en Supabase > SQL Editor.

create extension if not exists pgcrypto;

create table if not exists public.destinations (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique,
  name        text not null,
  region      text not null,
  iso2        char(2),                 -- null para planes regionales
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
select d.slug, d.name, d.region, d.iso2, d.image_url, d.is_popular, d.sort_order,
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
grant select (id, destination_id, name, data_gb, validity_days, price_usd, sort_order, active)
  on public.plans to anon, authenticated;
grant select on public.destinations_with_price to anon, authenticated;

-- Datos de ejemplo (precios ilustrativos)
insert into public.destinations (slug, name, region, iso2, image_url, is_popular, sort_order) values
  ('espana', 'España', 'Europa', 'ES', '/img/espana.jpg', true, 1),
  ('estados-unidos', 'Estados Unidos', 'Norteamérica', 'US', '/img/estados-unidos.jpg', true, 2),
  ('italia', 'Italia', 'Europa', 'IT', '/img/italia.jpg', true, 3),
  ('mexico', 'México', 'Norteamérica', 'MX', null, false, 4),
  ('francia', 'Francia', 'Europa', 'FR', null, false, 5),
  ('portugal', 'Portugal', 'Europa', 'PT', null, false, 6),
  ('reino-unido', 'Reino Unido', 'Europa', 'GB', null, false, 7),
  ('colombia', 'Colombia', 'Sudamérica', 'CO', null, false, 8),
  ('panama', 'Panamá', 'Centroamérica', 'PA', null, false, 9),
  ('republica-dominicana', 'República Dominicana', 'Caribe', 'DO', null, false, 10),
  ('japon', 'Japón', 'Asia', 'JP', null, false, 11),
  ('europa', 'Europa (40+ países)', 'Regional', null, null, false, 12)
on conflict (slug) do nothing;

insert into public.plans (destination_id, name, data_gb, validity_days, price_usd, sort_order)
select d.id, p.name, p.data_gb, p.days, p.price, p.ord
from public.destinations d
cross join (values
  ('Básico', 1::numeric, 7, 4.50::numeric, 1),
  ('Viajero', 3, 15, 9.90, 2),
  ('Explorador', 5, 30, 14.90, 3),
  ('Nómada', 10, 30, 24.90, 4)
) as p(name, data_gb, days, price, ord)
where not exists (select 1 from public.plans x where x.destination_id = d.id);
