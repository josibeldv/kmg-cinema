// Vista segura cuando el ID no existe o no es válido
import Link from "next/link";

export default function PeliculaNotFound() {
  return (
    <section style={{ paddingTop: "2rem" }}>
      <h1>Película no encontrada</h1>
      <p className="card-meta" style={{ marginTop: "0.5rem" }}>
        El identificador solicitado no corresponde a una película válida en TMDB.
      </p>
      <Link href="/" className="btn-primary">
        Volver al inicio
      </Link>
    </section>
  );
}