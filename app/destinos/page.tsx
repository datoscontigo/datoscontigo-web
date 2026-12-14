import type { Metadata } from "next";
import { SearchBox } from "@/components/SearchBox";
import { DestinationCard } from "@/components/DestinationCard";
import { getDestinations } from "@/lib/data";

export const metadata: Metadata = {
  title: "Destinos",
  description: "Planes eSIM por país y región. Busca tu destino y compara datos, días y precio."
};

export default async function Destinos({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  const list = await getDestinations(q);

  return (
    <section className="container section page-top">
      <h1 className="page-title">Destinos</h1>
      <div className="page-search">
        <SearchBox defaultValue={q ?? ""} />
      </div>
      {q && (
        <p className="muted">
          {list.length} {list.length === 1 ? "resultado" : "resultados"} para “{q}”
        </p>
      )}
      {list.length === 0 ? (
        <p className="empty">Aún no tenemos ese destino. Prueba con el país o la región (por ejemplo, Europa).</p>
      ) : (
        <div className="dest-grid">
          {list.map((d) => (
            <DestinationCard key={d.slug} d={d} showPrice />
          ))}
        </div>
      )}
    </section>
  );
}
