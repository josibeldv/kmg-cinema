import { Suspense } from "react";
import Link from "next/link";
import MovieCard from "../components/MovieCard";
import ExplorarFiltros from "./ExplorarFiltros";
import {
  discoverMovies,
  getMovieGenres,
  searchMoviesByTitle,
} from "../services/tmdb";

interface ExplorarPageProps {
  searchParams: Promise<{
    q?: string;
    genre?: string;
    year?: string;
    sort?: string;
    page?: string;
  }>;
}

function buildPageHref(
  params: { q?: string; genre?: string; year?: string; sort?: string },
  targetPage: number
) {
  const sp = new URLSearchParams();
  if (params.q) {
    sp.set("q", params.q);
  } else {
    if (params.genre) sp.set("genre", params.genre);
    if (params.year) sp.set("year", params.year);
    if (params.sort) sp.set("sort", params.sort);
  }
  sp.set("page", String(targetPage));
  return `/explorar?${sp.toString()}`;
}

async function ExplorarContent({ searchParams }: ExplorarPageProps) {
  const params = await searchParams;
  const query = (params.q || "").trim();
  const genre = params.genre || "";
  const year = params.year || "";
  const sort = params.sort || "popularity.desc";
  const requestedPage = Number(params.page) || 1;
  const currentPage = requestedPage < 1 ? 1 : requestedPage;

  const [genres, data] = await Promise.all([
    getMovieGenres(),
    query
      ? searchMoviesByTitle(query, currentPage)
      : discoverMovies({ genre, year, sortBy: sort, page: currentPage }),
  ]);

  const totalPages = data.total_pages || 1;

  return (
    <>
      <ExplorarFiltros
        genres={genres}
        initialQuery={query}
        initialGenre={genre}
        initialYear={year}
        initialSort={sort}
      />

      <p className="card-meta">
        {query
          ? `Resultados de búsqueda para "${query}"`
          : "Modo Descubrir · Catálogo filtrado"}
      </p>

      {data.results.length === 0 ? (
        <p style={{ marginTop: "1.5rem" }}>
          No se encontraron películas con los criterios seleccionados.
        </p>
      ) : (
        <div className="movie-grid">
          {data.results.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}

      <nav className="pagination" aria-label="Paginación de explorar">
        <Link
          href={buildPageHref({ q: query, genre, year, sort }, currentPage - 1)}
          className={`page-btn ${currentPage <= 1 ? "disabled" : ""}`}
        >
          Anterior
        </Link>
        <span>
          Página {currentPage} de {totalPages}
        </span>
        <Link
          href={buildPageHref({ q: query, genre, year, sort }, currentPage + 1)}
          className={`page-btn ${currentPage >= totalPages ? "disabled" : ""}`}
        >
          Siguiente
        </Link>
      </nav>
    </>
  );
}

export default function ExplorarPage({ searchParams }: ExplorarPageProps) {
  return (
    <section style={{ paddingTop: "1.5rem" }}>
      <h1>Explorar películas</h1>
      <Suspense fallback={<p style={{ marginTop: "1.5rem" }}>Cargando explorador...</p>}>
        <ExplorarContent searchParams={searchParams} />
      </Suspense>
    </section>
  );
}