import Link from "next/link";
import { flag, formatUSD } from "@/lib/data";
import type { Destination } from "@/lib/types";

export function DestinationCard({ d, showPrice = false }: { d: Destination; showPrice?: boolean }) {
  return (
    <Link href={`/destinos/${d.slug}`} className="dest-card">
      <div className="dest-media">
        {d.image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={d.image_url} alt={d.name} loading="lazy" />
        ) : (
          <span className="dest-flag" aria-hidden="true">{flag(d.iso2)}</span>
        )}
      </div>
      <div className="dest-body">
        <span className="dest-name">{d.name}</span>
        {showPrice && d.min_price_usd != null && (
          <span className="dest-price">Desde {formatUSD(d.min_price_usd)}</span>
        )}
      </div>
      <svg className="chev" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Link>
  );
}
