import { createClient } from "@supabase/supabase-js";
import { fallbackDestinations } from "./fallback";
import type { Destination, Plan } from "./types";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase = url && key ? createClient(url, key, { auth: { persistSession: false } }) : null;

const normalize = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

export async function getDestinations(query?: string): Promise<Destination[]> {
  let list: Destination[] = fallbackDestinations;

  if (supabase) {
    const { data, error } = await supabase
      .from("destinations_with_price")
      .select("slug,name,name_pt,name_en,region,iso2,image_url,is_popular,sort_order,min_price_usd")
      .order("sort_order", { ascending: true });
    if (error) console.error("[supabase] destinations:", error.message);
    else list = (data ?? []) as Destination[];
  }

  if (!query) return list;
  const q = normalize(query);
  return list.filter((x) =>
    [x.name, x.name_pt, x.name_en, x.region].some((v) => v && normalize(v).includes(q))
  );
}

export async function getPopularDestinations(limit = 3): Promise<Destination[]> {
  const all = await getDestinations();
  return all.filter((x) => x.is_popular).slice(0, limit);
}

export async function getDestination(slug: string): Promise<Destination | null> {
  if (!supabase) return fallbackDestinations.find((x) => x.slug === slug) ?? null;

  const { data, error } = await supabase
    .from("destinations")
    .select(
      "slug,name,name_pt,name_en,region,iso2,image_url,is_popular,sort_order,plans(id,name,data_gb,validity_days,price_usd,fair_use,hotspot,sort_order)"
    )
    .eq("slug", slug)
    .eq("plans.active", true)
    .order("sort_order", { referencedTable: "plans", ascending: true })
    .maybeSingle();

  if (error) {
    console.error("[supabase] destination:", error.message);
    return null;
  }
  return data as (Destination & { plans: Plan[] }) | null;
}

export function flag(iso2: string | null): string {
  if (!iso2) return "🌍";
  return iso2
    .toUpperCase()
    .replace(/./g, (c) => String.fromCodePoint(127397 + c.charCodeAt(0)));
}

export function formatUSD(n: number | null | undefined): string {
  if (n == null) return "";
  return new Intl.NumberFormat("es-US", { style: "currency", currency: "USD" }).format(n);
}
