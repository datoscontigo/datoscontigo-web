import Link from "next/link";
import { SearchBox } from "@/components/SearchBox";
import { DestinationCard } from "@/components/DestinationCard";
import { HowItWorks } from "@/components/HowItWorks";
import { Faq } from "@/components/Faq";
import { getPopularDestinations } from "@/lib/data";

export const revalidate = 3600;

export default async function Home() {
  const popular = await getPopularDestinations(3);

  return (
    <>
      <section className="hero">
        <div className="hero-media" aria-hidden="true" />
        <div className="container hero-content">
          <p className="eyebrow">eSIM internacional</p>
          <h1>¿A dónde viajas?</h1>
          <p className="hero-sub">Contigo donde vayas</p>
          <SearchBox />
        </div>
      </section>

      <section className="container section">
        <div className="section-head">
          <h2>Destinos populares</h2>
          <Link href="/destinos" className="link-arrow desk-only">
            Ver todos los destinos <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="dest-grid">
          {popular.map((d) => (
            <DestinationCard key={d.slug} d={d} />
          ))}
        </div>
        <Link href="/destinos" className="btn-coral mob-only">
          Ver todos los destinos
        </Link>
      </section>

      <HowItWorks />
      <Faq />
    </>
  );
}
