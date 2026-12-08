// Encabezado y menú principal de KMG Cinema
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand">
        <Image
            src="https://www.kmg.com.ve/static/media/logo.ee7ba90d.png"
            alt="Logo KMG"
            width={236}
            height={36}
            style={{ objectFit: "contain" }}
          />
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