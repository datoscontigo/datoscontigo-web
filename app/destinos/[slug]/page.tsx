import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatUSD, getDestination } from "@/lib/data";
import { Flag } from "@/components/Flag";

export const revalidate = 3600;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const d = await getDestination(slug);
  if (!d) return { title: "Destino no encontrado" };
  return {
    title: `eSIM para ${d.name}`,
    description: `Planes de datos eSIM para ${d.name}. Actívala antes de viajar y conéctate al aterrizar.`
  };
}

export default async function DestinoPage({ params }: Props) {
  const { slug } = await params;
  const d = await getDestination(slug);
  if (!d) notFound();

  return (
    <section className="container section page-top">
      <Link href="/destinos" className="link-back">← Todos los destinos</Link>
      <div className="dest-header">
        {d.image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={d.image_url} alt={d.name} className="dest-header-img" />
        ) : (
          <span className="dest-header-flag"><Flag iso2={d.iso2} size={110} /></span>
        )}
        <div>
          <p className="eyebrow">{d.region}</p>
          <h1 className="page-title">eSIM para {d.name}</h1>
          <p className="muted">Instálala antes de salir; los datos se activan al primer uso en destino. Conservas tu línea de WhatsApp.</p>
        </div>
      </div>

      <div className="plans">
        {(d.plans ?? []).map((p) => (
          <article key={p.id} className="plan">
            <h2 className="plan-name">{p.name}</h2>
            <p className="plan-data">{p.data_gb == null ? "Ilimitado" : `${p.data_gb} GB`}</p>
            <p className="plan-days">{p.validity_days} días{p.hotspot ? " · Hotspot incluido" : ""}</p>
            {p.fair_use && <p className="plan-fair">{p.fair_use}</p>}
            <p className="plan-price">{formatUSD(p.price_usd)}</p>
            <button className="btn-primary" type="button" disabled title="Pago en línea próximamente">
              Comprar
            </button>
          </article>
        ))}
      </div>
      <p className="muted small">El pago en línea se habilita en la siguiente fase. Precios en dólares estadounidenses.</p>
    </section>
  );
}
