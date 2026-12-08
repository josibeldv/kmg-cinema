// Tarjeta reutilizable (afiche, título, año, nota y Ver detalle)
import Image from "next/image";
import Link from "next/link";

export interface MovieCardData {
  id: number;
  title: string;
  release_date?: string;
  vote_average: number;
  poster_path: string | null;
}

export default function MovieCard({ movie }: { movie: MovieCardData }) {
  const year = movie.release_date ? movie.release_date.slice(0, 4) : "S/F";
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : "N/A";
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  return (
    <article className="movie-card">
      <div className="poster-wrapper">
        {posterUrl ? (
          <Image
            src={posterUrl}
            alt={`Afiche de ${movie.title}`}
            fill
            sizes="(max-width: 768px) 50vw, 220px"
            style={{ objectFit: "cover" }}
          />
        ) : (
          <div style={{ padding: "1rem", color: "#9ca3af" }}>Sin afiche</div>
        )}
      </div>

      <div className="card-body">
        <h3 className="card-title">{movie.title}</h3>
        <p className="card-meta">
          {year} · ★ {rating}
        </p>
        <Link href={`/peliculas/${movie.id}`} className="detail-link">
          Ver detalle
        </Link>
      </div>
    </article>
  );
}