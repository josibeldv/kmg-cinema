// app/peliculas/[id]/page.tsx: Detalle completo de película por ID
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getMovieById } from "../../services/tmdb";

interface DetailPageProps {
  params: Promise<{ id: string }>;
}

async function MovieDetailContent({ params }: DetailPageProps) {
  const { id } = await params;
  const movie = await getMovieById(id);

  if (!movie) {
    notFound();
  }

  const year = movie.release_date ? movie.release_date.slice(0, 4) : "S/F";
  const runtimeText = movie.runtime ? `${movie.runtime} min` : "Duración no disponible";
  const ratingText = movie.vote_average ? `★ ${movie.vote_average.toFixed(1)}` : "Sin calificación";
  const genresText =
    movie.genres && movie.genres.length > 0
      ? movie.genres.map((g) => g.name)
      : ["Sin género"];
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  return (
    <article className="detail-layout">
      <div className="detail-poster">
        {posterUrl ? (
          <Image
            src={posterUrl}
            alt={`Afiche de ${movie.title}`}
            fill
            sizes="(max-width: 768px) 260px, 280px"
            style={{ objectFit: "cover" }}
          />
        ) : (
          <div style={{ padding: "1rem", opacity: 0.75 }}>Sin afiche disponible</div>
        )}
      </div>

      <div className="detail-info">
        <h1>{movie.title}</h1>

        <div className="detail-meta">
          <span>Año: {year}</span>
          <span>·</span>
          <span>Duración: {runtimeText}</span>
          <span>·</span>
          <span>Calificación: {ratingText}</span>
        </div>

        <div>
          <p style={{ fontWeight: 600, marginBottom: "0.4rem" }}>Géneros:</p>
          <div className="genre-list">
            {genresText.map((genre) => (
              <span key={genre} className="genre-badge">
                {genre}
              </span>
            ))}
          </div>
        </div>

        <div>
          <p style={{ fontWeight: 600, marginBottom: "0.35rem" }}>Sinopsis:</p>
          <p style={{ lineHeight: 1.6 }}>
            {movie.overview || "Sinopsis no disponible en este idioma."}
          </p>
        </div>

        <div>
          <Link href="/" className="detail-link">
            ← Volver a Inicio
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function PeliculaDetallePage({ params }: DetailPageProps) {
  return (
    <section style={{ paddingTop: "1rem" }}>
      <Suspense fallback={<p style={{ marginTop: "1.5rem" }}>Cargando detalle de película...</p>}>
        <MovieDetailContent params={params} />
      </Suspense>
    </section>
  );
}