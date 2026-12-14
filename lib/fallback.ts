import type { Destination, Plan } from "./types";

// Datos de ejemplo. Se usan solo si no hay variables de Supabase configuradas.
// Precios ilustrativos: reemplazar por la tarifa real del proveedor mayorista.
const basePlans = (factor: number): Plan[] => [
  { id: "1", name: "Básico", data_gb: 1, validity_days: 7, price_usd: +(4.5 * factor).toFixed(2) },
  { id: "2", name: "Viajero", data_gb: 3, validity_days: 15, price_usd: +(9.9 * factor).toFixed(2) },
  { id: "3", name: "Explorador", data_gb: 5, validity_days: 30, price_usd: +(14.9 * factor).toFixed(2) },
  { id: "4", name: "Nómada", data_gb: 10, validity_days: 30, price_usd: +(24.9 * factor).toFixed(2) }
];

const d = (
  slug: string,
  name: string,
  region: string,
  iso2: string | null,
  factor: number,
  sort_order: number,
  is_popular = false,
  image_url: string | null = null
): Destination => ({
  slug,
  name,
  region,
  iso2,
  image_url,
  is_popular,
  sort_order,
  plans: basePlans(factor)
});

export const fallbackDestinations: Destination[] = [
  d("espana", "España", "Europa", "ES", 1, 1, true, "/img/espana.jpg"),
  d("estados-unidos", "Estados Unidos", "Norteamérica", "US", 1.1, 2, true, "/img/estados-unidos.jpg"),
  d("italia", "Italia", "Europa", "IT", 1, 3, true, "/img/italia.jpg"),
  d("mexico", "México", "Norteamérica", "MX", 1.1, 4),
  d("francia", "Francia", "Europa", "FR", 1, 5),
  d("portugal", "Portugal", "Europa", "PT", 1, 6),
  d("reino-unido", "Reino Unido", "Europa", "GB", 1.05, 7),
  d("colombia", "Colombia", "Sudamérica", "CO", 1.2, 8),
  d("panama", "Panamá", "Centroamérica", "PA", 1.3, 9),
  d("republica-dominicana", "República Dominicana", "Caribe", "DO", 1.3, 10),
  d("japon", "Japón", "Asia", "JP", 1.1, 11),
  d("europa", "Europa (40+ países)", "Regional", null, 1.4, 12)
].map((x) => ({ ...x, min_price_usd: Math.min(...(x.plans ?? []).map((p) => p.price_usd)) }));
