import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Mi eSIM" };

export default function MiEsim() {
  return (
    <section className="container section page-top narrow">
      <h1 className="page-title">Mi eSIM</h1>
      <p className="lead">
        Aquí podrás ver tus eSIM, el consumo de datos y hacer recargas. Lo habilitamos junto con el pago en línea.
      </p>
      <p className="muted">
        Mientras tanto, revisa si tu equipo es compatible en <Link href="/compatibilidad">Compatibilidad</Link>.
      </p>
    </section>
  );
}
