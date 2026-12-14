import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container section page-top narrow">
      <h1 className="page-title">No encontramos esa página</h1>
      <p className="lead">
        Vuelve a <Link href="/destinos">Destinos</Link> y busca tu país.
      </p>
    </section>
  );
}
