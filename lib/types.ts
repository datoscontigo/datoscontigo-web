export type Plan = {
  id: string;
  name: string;
  data_gb: number | null; // null = datos ilimitados
  validity_days: number;
  price_usd: number;
  fair_use: string | null; // política de uso justo en planes ilimitados
  hotspot: boolean;
};

export type Destination = {
  slug: string;
  name: string;
  name_pt: string | null;
  name_en: string | null;
  region: string;
  iso2: string | null;
  image_url: string | null;
  is_popular: boolean;
  sort_order: number;
  min_price_usd?: number | null;
  plans?: Plan[];
};
