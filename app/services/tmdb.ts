// Consulta cartelera en TMDB con token Bearer y respaldo a populares
export interface TmdbMovieItem {
  id: number;
  title: string;
  poster_path: string | null;
  vote_average: number;
}

interface TmdbMovieListResponse {
  results: TmdbMovieItem[];
}

const TMDB_BASE_URL = "https://api.themoviedb.org/3";

async function fetchTmdbList(
  endpoint: "/movie/now_playing" | "/movie/popular",
  language = "es-ES"
): Promise<TmdbMovieItem[]> {
  const token = process.env.TMDB_READ_ACCESS_TOKEN;

  if (!token) {
    throw new Error("Falta TMDB_READ_ACCESS_TOKEN en .env.local");
  }

  const url = `${TMDB_BASE_URL}${endpoint}?language=${encodeURIComponent(language)}&page=1`;

  const response = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      accept: "application/json",
    },
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error(`Error en TMDB (${endpoint}): HTTP ${response.status}`);
  }

  const data = (await response.json()) as TmdbMovieListResponse;
  return data.results;
}

export async function obtenerCartelera(language = "es-ES"): Promise<{
  fuente: "cartelera" | "populares";
  peliculas: TmdbMovieItem[];
}> {
  const enCartelera = await fetchTmdbList("/movie/now_playing", language);

  if (enCartelera.length > 0) {
    return { fuente: "cartelera", peliculas: enCartelera };
  }

  // Si la lista regional está vacía, consulta populares como respaldo
  const populares = await fetchTmdbList("/movie/popular", language);
  return { fuente: "populares", peliculas: populares };
}