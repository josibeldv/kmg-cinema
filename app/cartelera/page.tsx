// app/cartelera/page.tsx: Catálogo paginado de películas en cartelera con Suspense
import { Suspense } from "react";
import Link from "next/link";
import MovieCard from "../components/MovieCard";
import { getMoviesByEndpoint } from "../services/tmdb";

interface PageProps {
  searchParams: Promise<{ page?: string }>;
}

async function CarteleraListado({ searchParams }: PageProps) {
  const params = await searchParams;
  const requestedPage = Number(params.page) || 1;
  const currentPage = requestedPage < 1 ? 1 : requestedPage;

  const data = await getMoviesByEndpoint("/movie/now_playing", currentPage);
  const totalPages = data.total_pages;

  return (
    <>
      <div className="movie-grid">
        {data.results.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>

      <nav className="pagination" aria-label="Paginación de cartelera">
        <Link
          href={`/cartelera?page=${currentPage - 1}`}
          className={`page-btn ${currentPage <= 1 ? "disabled" : ""}`}
        >
          Anterior
        </Link>
        <span>
          Página {currentPage} de {totalPages}
        </span>
        <Link
          href={`/cartelera?page=${currentPage + 1}`}
          className={`page-btn ${currentPage >= totalPages ? "disabled" : ""}`}
        >
          Siguiente
        </Link>
      </nav>
    </>
  );
}

export default function CarteleraPage({ searchParams }: PageProps) {
  return (
    <section style={{ paddingTop: "1.5rem" }}>
      <h1>En cartelera</h1>
      <p className="card-meta">Películas de la página recibida</p>

      <Suspense fallback={<p style={{ marginTop: "1rem" }}>Cargando cartelera...</p>}>
        <CarteleraListado searchParams={searchParams} />
      </Suspense>
    </section>
  );
}