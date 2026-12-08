// app/page.tsx: Vista Inicio según wireframe superior
import Image from "next/image";
import Link from "next/link";
import MovieCard from "./components/MovieCard";
import { getMoviesByEndpoint } from "./services/tmdb";

export default async function HomePage() {
  const [populares, cartelera, estrenos] = await Promise.all([
    getMoviesByEndpoint("/movie/popular", 1),
    getMoviesByEndpoint("/movie/now_playing", 1),
    getMoviesByEndpoint("/movie/upcoming", 1),
  ]);

  const destacada = populares.results[0];
  const backdropUrl = destacada?.backdrop_path
    ? `https://image.tmdb.org/t/p/w1280${destacada.backdrop_path}`
    : null;

  return (
    <div>
      {destacada && (
        <section className="hero-banner">
          <div>
            <p style={{ color: "#60a5fa", fontWeight: 700, fontSize: "0.85rem" }}>
              Película destacada
            </p>
            <h1 style={{ fontSize: "1.8rem", margin: "0.3rem 0" }}>{destacada.title}</h1>
            <p className="card-meta" style={{ marginBottom: "0.75rem" }}>
              {destacada.release_date?.slice(0, 4) || "S/F"} · ★{" "}
              {destacada.vote_average.toFixed(1)}
            </p>
            <p style={{ color: "#d1d5db", fontSize: "0.95rem" }}>
              {destacada.overview || "Sinopsis no disponible."}
            </p>
            <Link href={`/peliculas/${destacada.id}`} className="btn-primary">
              Ver detalle
            </Link>
          </div>

          <div className="hero-backdrop">
            {backdropUrl && (
              <Image
                src={backdropUrl}
                alt={`Fondo de ${destacada.title}`}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 500px"
                style={{ objectFit: "cover" }}
              />
            )}
          </div>
        </section>
      )}

      <section>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2>En cartelera</h2>
          <Link href="/cartelera" style={{ color: "#60a5fa" }}>
            Ver cartelera →
          </Link>
        </div>
        <div className="movie-grid">
          {cartelera.results.slice(0, 5).map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>

      <section>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2>Próximos estrenos</h2>
          <Link href="/estrenos" style={{ color: "#60a5fa" }}>
            Ver estrenos →
          </Link>
        </div>
        <div className="movie-grid">
          {estrenos.results.slice(0, 5).map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>
    </div>
  );
}