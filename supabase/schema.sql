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

-- Catálogo (prototipo abril 2026 + Panamá, República Dominicana y Europa regional)
insert into public.destinations (slug, name, name_pt, name_en, region, iso2, price_factor, image_url, is_popular, sort_order) values
  ('espana', 'España', 'Espanha', 'Spain', 'Europa', 'ES', 1.00, '/img/espana.jpg', true, 1),
  ('estados-unidos', 'Estados Unidos', 'Estados Unidos', 'United States', 'Norteamérica', 'US', 0.95, '/img/estados-unidos.jpg', true, 2),
  ('italia', 'Italia', 'Itália', 'Italy', 'Europa', 'IT', 1.02, '/img/italia.jpg', true, 3),
  ('francia', 'Francia', 'França', 'France', 'Europa', 'FR', 1.05, null, false, 4),
  ('reino-unido', 'Reino Unido', 'Reino Unido', 'United Kingdom', 'Europa', 'GB', 1.08, null, false, 5),
  ('alemania', 'Alemania', 'Alemanha', 'Germany', 'Europa', 'DE', 1.00, null, false, 6),
  ('portugal', 'Portugal', 'Portugal', 'Portugal', 'Europa', 'PT', 0.92, null, false, 7),
  ('paises-bajos', 'Países Bajos', 'Países Baixos', 'Netherlands', 'Europa', 'NL', 1.00, null, false, 8),
  ('suiza', 'Suiza', 'Suíça', 'Switzerland', 'Europa', 'CH', 1.25, null, false, 9),
  ('turquia', 'Turquía', 'Turquia', 'Turkey', 'Europa', 'TR', 0.85, null, false, 10),
  ('mexico', 'México', 'México', 'Mexico', 'Norteamérica', 'MX', 0.92, null, false, 11),
  ('canada', 'Canadá', 'Canadá', 'Canada', 'Norteamérica', 'CA', 0.98, null, false, 12),
  ('panama', 'Panamá', 'Panamá', 'Panama', 'Centroamérica', 'PA', 1.10, null, false, 13),
  ('republica-dominicana', 'República Dominicana', 'República Dominicana', 'Dominican Republic', 'Caribe', 'DO', 1.10, null, false, 14),
  ('colombia', 'Colombia', 'Colômbia', 'Colombia', 'Sudamérica', 'CO', 0.98, null, false, 15),
  ('argentina', 'Argentina', 'Argentina', 'Argentina', 'Sudamérica', 'AR', 1.00, null, false, 16),
  ('brasil', 'Brasil', 'Brasil', 'Brazil', 'Sudamérica', 'BR', 1.10, null, false, 17),
  ('chile', 'Chile', 'Chile', 'Chile', 'Sudamérica', 'CL', 0.95, null, false, 18),
  ('peru', 'Perú', 'Peru', 'Peru', 'Sudamérica', 'PE', 0.90, null, false, 19),
  ('japon', 'Japón', 'Japão', 'Japan', 'Asia', 'JP', 1.20, null, false, 20),
  ('emiratos-arabes', 'Dubái / EAU', 'Dubai / EAU', 'Dubai / UAE', 'Medio Oriente', 'AE', 1.15, null, false, 21),
  ('europa', 'Europa (40+ países)', 'Europa (40+ países)', 'Europe (40+ countries)', 'Regional', null, 1.30, null, false, 22)
on conflict (slug) do nothing;

-- Tarifa base x factor del país (precios ilustrativos)
insert into public.plans (destination_id, name, data_gb, validity_days, price_usd, fair_use, sort_order)
select d.id, p.name, p.data_gb, p.days, round(p.base * d.price_factor, 2), p.fair_use, p.ord
from public.destinations d
cross join (values
  ('Básico',       1::numeric,    7,  4.50::numeric, null::text, 1),
  ('Viajero',      3,            15,  8.00, null, 2),
  ('Explorador',   5,            30, 12.00, null, 3),
  ('Nómada',      10,            30, 18.00, null, 4),
  ('Nómada plus', 20,            30, 28.00, null, 5),
  ('Ilimitado 15', null,         15, 22.00, 'Alta velocidad hasta 2 GB, luego 128 Kbps', 6),
  ('Ilimitado 30', null,         30, 35.00, 'Alta velocidad hasta 5 GB, luego 128 Kbps', 7)
) as p(name, data_gb, days, base, fair_use, ord)
where not exists (select 1 from public.plans x where x.destination_id = d.id);
