import Link from "next/link";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <Logo />
        <nav aria-label="Pie de página">
          <Link href="/destinos">Destinos</Link>
          <Link href="/compatibilidad">Compatibilidad</Link>
          <Link href="/mi-esim">Mi eSIM</Link>
        </nav>
        <p className="muted">
          © {new Date().getFullYear()} DatosContigo, marca comercial de AseguraPro LLC. Servicio de conectividad digital.
        </p>
      </div>
    </footer>
  );
}
