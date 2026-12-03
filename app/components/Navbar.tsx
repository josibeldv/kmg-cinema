// Encabezado y menú principal de KMG Cinema
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand">
          KMG CINEMA
        </Link>
        <nav className="main-nav" aria-label="Navegación principal">
          <Link href="/">Inicio</Link>
          <Link href="/cartelera">Cartelera</Link>
          <Link href="/estrenos">Estrenos</Link>
          <Link href="/explorar">Explorar</Link>
          <Link href="/favoritos">Favoritos*</Link>
        </nav>
      </div>
    </header>
  );
}