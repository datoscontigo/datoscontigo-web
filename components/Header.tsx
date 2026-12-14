import Link from "next/link";
import { Logo } from "./Logo";

export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" aria-label="DatosContigo, inicio">
          <Logo />
        </Link>
        <nav className="main-nav" aria-label="Principal">
          <Link href="/destinos">Destinos</Link>
          <Link href="/#como-funciona">Cómo funciona</Link>
          <Link href="/compatibilidad">Compatibilidad</Link>
        </nav>
        <Link href="/mi-esim" className="btn-outline">
          Mi eSIM
        </Link>
      </div>
    </header>
  );
}
