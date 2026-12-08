// app/estrenos/page.tsx: Catálogo paginado de próximos estrenos con Suspense
import { Suspense } from "react";
import Link from "next/link";
import MovieCard from "../components/MovieCard";
import { getMoviesByEndpoint } from "../services/tmdb";

interface PageProps {
  searchParams: Promise<{ page?: string }>;
}

async function EstrenosListado({ searchParams }: PageProps) {
  const params = await searchParams;
  const requestedPage = Number(params.page) || 1;
  const currentPage = requestedPage < 1 ? 1 : requestedPage;

  const data = await getMoviesByEndpoint("/movie/upcoming", currentPage);
  const totalPages = data.total_pages;

  return (
    <>
      <div className="movie-grid">
        {data.results.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>

      <nav className="pagination" aria-label="Paginación de estrenos">
        <Link
          href={`/estrenos?page=${currentPage - 1}`}
          className={`page-btn ${currentPage <= 1 ? "disabled" : ""}`}
        >
          Anterior
        </Link>
        <span>
          Página {currentPage} de {totalPages}
        </span>
        <Link
          href={`/estrenos?page=${currentPage + 1}`}
          className={`page-btn ${currentPage >= totalPages ? "disabled" : ""}`}
        >
          Siguiente
        </Link>
      </nav>
    </>
  );
}

export default function EstrenosPage({ searchParams }: PageProps) {
  return (
    <section style={{ paddingTop: "1.5rem" }}>
      <h1>Próximos estrenos</h1>
      <p className="card-meta">Películas de la página recibida</p>

      <Suspense fallback={<p style={{ marginTop: "1rem" }}>Cargando estrenos...</p>}>
        <EstrenosListado searchParams={searchParams} />
      </Suspense>
    </section>
  );
}