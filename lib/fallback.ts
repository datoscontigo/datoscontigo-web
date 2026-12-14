import type { Destination, Plan } from "./types";

// Datos de respaldo cuando no hay variables de Supabase. Deben coincidir con supabase/schema.sql.
// Catálogo, tarifa base y factores por país tomados del prototipo de abril 2026.
// Precios ilustrativos: reemplazar por la tarifa real del proveedor mayorista.

type BasePlan = Omit<Plan, "id" | "price_usd"> & { base: number };

const basePlans: BasePlan[] = [
  { name: "Básico", data_gb: 1, validity_days: 7, base: 4.5, fair_use: null, hotspot: true },
  { name: "Viajero", data_gb: 3, validity_days: 15, base: 8, fair_use: null, hotspot: true },
  { name: "Explorador", data_gb: 5, validity_days: 30, base: 12, fair_use: null, hotspot: true },
  { name: "Nómada", data_gb: 10, validity_days: 30, base: 18, fair_use: null, hotspot: true },
  { name: "Nómada plus", data_gb: 20, validity_days: 30, base: 28, fair_use: null, hotspot: true },
  { name: "Ilimitado 15", data_gb: null, validity_days: 15, base: 22, fair_use: "Alta velocidad hasta 2 GB, luego 128 Kbps", hotspot: true },
  { name: "Ilimitado 30", data_gb: null, validity_days: 30, base: 35, fair_use: "Alta velocidad hasta 5 GB, luego 128 Kbps", hotspot: true }
];

type Row = [slug: string, name: string, pt: string, en: string, region: string, iso2: string | null, factor: number, popular?: boolean, img?: string];

const rows: Row[] = [
  ["espana", "España", "Espanha", "Spain", "Europa", "ES", 1.0, true, "/img/espana.jpg"],
  ["estados-unidos", "Estados Unidos", "Estados Unidos", "United States", "Norteamérica", "US", 0.95, true, "/img/estados-unidos.jpg"],
  ["italia", "Italia", "Itália", "Italy", "Europa", "IT", 1.02, true, "/img/italia.jpg"],
  ["francia", "Francia", "França", "France", "Europa", "FR", 1.05],
  ["reino-unido", "Reino Unido", "Reino Unido", "United Kingdom", "Europa", "GB", 1.08],
  ["alemania", "Alemania", "Alemanha", "Germany", "Europa", "DE", 1.0],
  ["portugal", "Portugal", "Portugal", "Portugal", "Europa", "PT", 0.92],
  ["paises-bajos", "Países Bajos", "Países Baixos", "Netherlands", "Europa", "NL", 1.0],
  ["suiza", "Suiza", "Suíça", "Switzerland", "Europa", "CH", 1.25],
  ["turquia", "Turquía", "Turquia", "Turkey", "Europa", "TR", 0.85],
  ["mexico", "México", "México", "Mexico", "Norteamérica", "MX", 0.92],
  ["canada", "Canadá", "Canadá", "Canada", "Norteamérica", "CA", 0.98],
  ["panama", "Panamá", "Panamá", "Panama", "Centroamérica", "PA", 1.1],
  ["republica-dominicana", "República Dominicana", "República Dominicana", "Dominican Republic", "Caribe", "DO", 1.1],
  ["colombia", "Colombia", "Colômbia", "Colombia", "Sudamérica", "CO", 0.98],
  ["argentina", "Argentina", "Argentina", "Argentina", "Sudamérica", "AR", 1.0],
  ["brasil", "Brasil", "Brasil", "Brazil", "Sudamérica", "BR", 1.1],
  ["chile", "Chile", "Chile", "Chile", "Sudamérica", "CL", 0.95],
  ["peru", "Perú", "Peru", "Peru", "Sudamérica", "PE", 0.9],
  ["japon", "Japón", "Japão", "Japan", "Asia", "JP", 1.2],
  ["emiratos-arabes", "Dubái / EAU", "Dubai / EAU", "Dubai / UAE", "Medio Oriente", "AE", 1.15],
  ["europa", "Europa (40+ países)", "Europa (40+ países)", "Europe (40+ countries)", "Regional", null, 1.3]
];

const round2 = (n: number) => Math.round(n * 100) / 100;

export const fallbackDestinations: Destination[] = rows.map(([slug, name, pt, en, region, iso2, factor, popular, img], i) => {
  const plans: Plan[] = basePlans.map(
    ({ base, ...p }, j) => ({ ...p, id: `${slug}-${j}`, price_usd: round2(base * factor) })
  );
  return {
    slug,
    name,
    name_pt: pt,
    name_en: en,
    region,
    iso2,
    image_url: img ?? null,
    is_popular: !!popular,
    sort_order: i + 1,
    plans,
    min_price_usd: Math.min(...plans.map((p) => p.price_usd))
  };
});
