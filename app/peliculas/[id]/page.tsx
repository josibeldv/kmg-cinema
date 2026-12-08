// app/peliculas/[id]/page.tsx: Detalle completo de película por ID
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getMovieById, getMovieCredits, getMovieTrailer,getMovieRecommendations } from "../../services/tmdb";
import MovieCard from "../../components/MovieCard";

interface DetailPageProps {
  params: Promise<{ id: string }>;
}

async function MovieDetailContent({ params }: DetailPageProps) {
  const { id } = await params;
  const movie = await getMovieById(id);

  if (!movie) {
    notFound();
  }
  const [credits, trailer,recommendations] = await Promise.all([
    getMovieCredits(id),
    getMovieTrailer(id),
    getMovieRecommendations(id),
  ]);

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
    <>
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
          <p style={{ fontWeight: 600, marginBottom: "0.25rem" }}>Dirección:</p>
          <p className="card-meta">{credits.director || "Director no disponible"}</p>
        </div>

        <div>
          <Link href="/" className="detail-link">
            ← Volver a Inicio
          </Link>
        </div>
      </div>
    </article>

    <section className="detail-section">
      <h2>Películas recomendadas</h2>
  {recommendations.hasError ? (
    <p className="card-meta" style={{ marginTop: "0.5rem" }}>
      No se pudieron cargar las recomendaciones en este momento.
    </p>
  ) : recommendations.items.length === 0 ? (
    <p className="card-meta" style={{ marginTop: "0.5rem" }}>
      No hay películas recomendadas disponibles para esta película.
    </p>
  ) : (
    <div className="movie-grid" style={{ marginTop: "1rem" }}>
      {recommendations.items.map((recMovie) => (
        <MovieCard key={recMovie.id} movie={recMovie} />
      ))}
    </div>
  )}
  <h2>Reparto principal</h2>
  {credits.cast.length === 0 ? (
    <p className="card-meta" style={{ marginTop: "0.5rem" }}>
      No hay información de reparto disponible.
    </p>
  ) : (
    <div className="cast-grid">
      {credits.cast.map((actor) => {
        const profileUrl = actor.profile_path
          ? `https://image.tmdb.org/t/p/w185${actor.profile_path}`
          : null;

        return (
          <article key={actor.id} className="cast-card">
            <div className="cast-photo">
              {profileUrl ? (
                <Image
                  src={profileUrl}
                  alt={actor.name}
                  fill
                  sizes="(max-width: 768px) 45vw, 160px"
                  style={{ objectFit: "cover" }}
                />
              ) : (
                <div style={{ padding: "0.75rem", fontSize: "0.8rem", opacity: 0.7 }}>
                  Sin foto
                </div>
              )}
            </div>
            <div className="cast-body">
              <span className="cast-name">{actor.name}</span>
              <span className="cast-character">
                {actor.character || "Personaje no indicado"}
              </span>
            </div>
          </article>
        );
      })}
    </div>
  )}
</section>

<section className="detail-section">
  <h2>Tráiler</h2>
  {trailer ? (
    <div style={{ marginTop: "0.75rem" }}>
      <a
        href={`https://www.youtube.com/watch?v=${trailer.key}`}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-primary"
        style={{ marginTop: 0 }}
      >
        Ver tráiler en YouTube ({trailer.name}) ↗
      </a>
    </div>
  ) : (
    <p className="card-meta" style={{ marginTop: "0.5rem" }}>
      No hay tráiler disponible en YouTube para esta película.
    </p>
  )}
</section>
    </>
    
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