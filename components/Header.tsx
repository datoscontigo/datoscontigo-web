import Link from "next/link";
import { Logo } from "./Logo";

const links = [
  { href: "/destinos", label: "Destinos" },
  { href: "/#como-funciona", label: "Cómo funciona" },
  { href: "/compatibilidad", label: "Compatibilidad" }
];

export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" aria-label="DatosContigo, inicio">
          <Logo />
        </Link>
        <nav className="main-nav" aria-label="Principal">
          {links.map((l) => (
            <Link key={l.href} href={l.href}>{l.label}</Link>
          ))}
        </nav>
        <Link href="/mi-esim" className="btn-outline desk-only">
          Mi eSIM
        </Link>
        <details className="mobile-menu">
          <summary aria-label="Abrir menú">
            <svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </summary>
          <nav aria-label="Menú móvil">
            {links.map((l) => (
              <Link key={l.href} href={l.href}>{l.label}</Link>
            ))}
            <Link href="/mi-esim" className="btn-outline">Mi eSIM</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
