# DatosContigo.com

Sitio de eSIM internacional para viajeros. Next.js 16 (App Router) + Supabase, listo para Vercel.

## Correr en local

```bash
npm install
cp .env.example .env.local   # opcional: sin variables usa datos de ejemplo
npm run dev                  # http://localhost:3000
```

## Supabase

Proyecto en producción: `esims` (ref `ujnuhzyrwzlteqquiwdg`, us-east-2). Migración aplicada el 2026-12-14: `supabase/migrations/20261214064900_init_destinations_plans.sql` + `supabase/seed.sql`. En el plan gratuito Supabase pausa el proyecto tras ~7 días sin actividad; si pasa, el sitio sigue funcionando con los datos de respaldo.

1. Crea el proyecto en supabase.com.
2. SQL Editor: ejecuta `supabase/schema.sql` (tablas `destinations` y `plans`, vista `destinations_with_price`, RLS y datos de ejemplo).
3. Project Settings > API: copia URL y anon key a `.env.local` y a Vercel.

Reglas de seguridad: el público solo lee destinos y planes activos. `cost_usd` y `provider_sku` no son legibles con la anon key. La escritura queda reservada a `service_role` (panel de Supabase o un backoffice futuro).

## Vercel

1. Sube este código a un repo de GitHub.
2. vercel.com > Add New Project > importa el repo (framework detectado: Next.js).
3. Environment Variables: `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
4. Domains: agrega `datoscontigo.com` y `www.datoscontigo.com` y apunta el DNS según indique Vercel.

## Estructura

- `app/` páginas: inicio, `/destinos` (búsqueda `?q=`), `/destinos/[slug]` (planes), `/compatibilidad`, `/mi-esim`
- `components/` header, logo SVG, buscador, tarjetas, "Cómo funciona"
- `lib/data.ts` lectura de Supabase con respaldo a `lib/fallback.ts` (22 destinos, 7 planes incl. 2 ilimitados)
- `lib/i18n.ts` textos es/pt/en heredados del prototipo de abril, listos para rutas `/pt` y `/en`
- `public/img/` fotos recortadas de la propuesta visual (baja resolución, reemplazar por fotos con licencia en alta)

## Pendiente (fase 2)

- Pago en línea (Stripe) y emisión de la eSIM vía API del proveedor mayorista (Airalo Partner, eSIM Access, etc.)
- Mi eSIM: login con Supabase Auth, QR de instalación, consumo y recargas
- Precios reales por destino (hoy: tarifa base del prototipo x factor por país, ilustrativos)
- Sitio en portugués e inglés usando `lib/i18n.ts` y las columnas `name_pt` / `name_en`
