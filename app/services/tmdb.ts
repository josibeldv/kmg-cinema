// app/services/tmdb.ts: Servicios de catálogo (populares, cartelera y próximos estrenos)
export interface TmdbMovie {
  id: number;
  title: string;
  overview: string;
  release_date: string;
  vote_average: number;
  poster_path: string | null;
  backdrop_path: string | null;
  genre_ids?: number[];
}

export interface TmdbPaginatedResponse {
  page: number;
  results: TmdbMovie[];
  total_pages: number;
  total_results: number;
}

const TMDB_BASE_URL = "https://api.themoviedb.org/3";

export async function getMoviesByEndpoint(
  endpoint: "/movie/popular" | "/movie/now_playing" | "/movie/upcoming",
  page = 1,
  language = "es-ES"
): Promise<TmdbPaginatedResponse> {
  const token = process.env.TMDB_READ_ACCESS_TOKEN;
  if (!token) {
    throw new Error("Falta TMDB_READ_ACCESS_TOKEN en .env.local");
  }



  const safePage = Math.max(1, Math.floor(page));
  const url = `${TMDB_BASE_URL}${endpoint}?language=${encodeURIComponent(language)}&page=${safePage}`;

  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      accept: "application/json",
    },
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error(`Error TMDB ${endpoint}: HTTP ${res.status}`);
  }

  return (await res.json()) as TmdbPaginatedResponse;
}
export interface TmdbGenre {
  id: number;
  name: string;
}

export interface TmdbMovieDetail {
  id: number;
  title: string;
  overview: string;
  release_date: string;
  runtime: number | null;
  genres: TmdbGenre[];
  vote_average: number;
  poster_path: string | null;
  backdrop_path: string | null;
}

export async function getMovieById(
  id: string | number,
  language = "es-ES"
): Promise<TmdbMovieDetail | null> {
  const token = process.env.TMDB_READ_ACCESS_TOKEN;
  if (!token) {
    throw new Error("Falta TMDB_READ_ACCESS_TOKEN en .env.local");
  }

  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return null;
  }

  const url = `${TMDB_BASE_URL}/movie/${numericId}?language=${encodeURIComponent(language)}`;

  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      accept: "application/json",
    },
    next: { revalidate: 3600 },
  });

  if (res.status === 404 || res.status === 400) {
    return null;
  }

  if (!res.ok) {
    throw new Error(`Error TMDB /movie/${numericId}: HTTP ${res.status}`);
  }

  return (await res.json()) as TmdbMovieDetail;
}

export async function searchMoviesByTitle(
  query: string,
  page = 1,
  language = "es-ES"
): Promise<TmdbPaginatedResponse> {
  const token = process.env.TMDB_READ_ACCESS_TOKEN;
  if (!token) throw new Error("Falta TMDB_READ_ACCESS_TOKEN en .env.local");

  const safePage = Math.max(1, Math.floor(page));
  const url = `${TMDB_BASE_URL}/search/movie?query=${encodeURIComponent(query)}&language=${encodeURIComponent(language)}&page=${safePage}`;

  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}`, accept: "application/json" },
    next: { revalidate: 3600 },
  });

  if (!res.ok) throw new Error(`Error TMDB /search/movie: HTTP ${res.status}`);
  return (await res.json()) as TmdbPaginatedResponse;
}

export async function getMovieGenres(language = "es-ES"): Promise<TmdbGenre[]> {
  const token = process.env.TMDB_READ_ACCESS_TOKEN;
  if (!token) throw new Error("Falta TMDB_READ_ACCESS_TOKEN en .env.local");

  const url = `${TMDB_BASE_URL}/genre/movie/list?language=${encodeURIComponent(language)}`;

  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}`, accept: "application/json" },
    next: { revalidate: 86400 },
  });

  if (!res.ok) throw new Error(`Error TMDB /genre/movie/list: HTTP ${res.status}`);
  const data = (await res.json()) as { genres: TmdbGenre[] };
  return data.genres;
}

export interface DiscoverFilters {
  genre?: string;
  year?: string;
  sortBy?: string;
  page?: number;
}

export async function discoverMovies(
  filters: DiscoverFilters,
  language = "es-ES"
): Promise<TmdbPaginatedResponse> {
  const token = process.env.TMDB_READ_ACCESS_TOKEN;
  if (!token) throw new Error("Falta TMDB_READ_ACCESS_TOKEN en .env.local");

  const params = new URLSearchParams({
    language,
    page: String(Math.max(1, Math.floor(filters.page || 1))),
    sort_by: filters.sortBy || "popularity.desc",
  });

  if (filters.genre) params.set("with_genres", filters.genre);
  if (filters.year) params.set("primary_release_year", filters.year);

  const url = `${TMDB_BASE_URL}/discover/movie?${params.toString()}`;

  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}`, accept: "application/json" },
    next: { revalidate: 3600 },
  });

  if (!res.ok) throw new Error(`Error TMDB /discover/movie: HTTP ${res.status}`);
  return (await res.json()) as TmdbPaginatedResponse;
}