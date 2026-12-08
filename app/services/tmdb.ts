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

export interface TmdbCastMember {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
}

export interface TmdbCrewMember {
  id: number;
  name: string;
  job: string;
}

export interface TmdbCreditsResponse {
  cast: TmdbCastMember[];
  crew: TmdbCrewMember[];
}

export interface TmdbVideoItem {
  id: string;
  key: string;
  name: string;
  site: string;
  type: string;
}

export interface TmdbVideosResponse {
  results: TmdbVideoItem[];
}

export async function getMovieCredits(
  id: string | number,
  language = "es-ES"
): Promise<{ director: string | null; cast: TmdbCastMember[] }> {
  const token = process.env.TMDB_READ_ACCESS_TOKEN;
  if (!token) throw new Error("Falta TMDB_READ_ACCESS_TOKEN en .env.local");

  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return { director: null, cast: [] };
  }

  const url = `${TMDB_BASE_URL}/movie/${numericId}/credits?language=${encodeURIComponent(language)}`;
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}`, accept: "application/json" },
    next: { revalidate: 3600 },
  });

  if (res.status === 404 || res.status === 400) {
    return { director: null, cast: [] };
  }
  if (!res.ok) {
    throw new Error(`Error TMDB /movie/${numericId}/credits: HTTP ${res.status}`);
  }

  const data = (await res.json()) as TmdbCreditsResponse;
  const directorMember = data.crew.find((person) => person.job === "Director");

  return {
    director: directorMember ? directorMember.name : null,
    cast: data.cast.slice(0, 6),
  };
}

export async function getMovieTrailer(
  id: string | number,
  language = "es-ES"
): Promise<TmdbVideoItem | null> {
  const token = process.env.TMDB_READ_ACCESS_TOKEN;
  if (!token) throw new Error("Falta TMDB_READ_ACCESS_TOKEN en .env.local");

  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return null;
  }

  const url = `${TMDB_BASE_URL}/movie/${numericId}/videos?language=${encodeURIComponent(language)}`;
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}`, accept: "application/json" },
    next: { revalidate: 3600 },
  });

  if (res.status === 404 || res.status === 400) {
    return null;
  }
  if (!res.ok) {
    throw new Error(`Error TMDB /movie/${numericId}/videos: HTTP ${res.status}`);
  }

  const data = (await res.json()) as TmdbVideosResponse;
  const trailer = data.results.find(
    (video) => video.site === "YouTube" && video.type === "Trailer"
  );

  return trailer ?? null;
}

export interface MovieRecommendationsResult {
  items: TmdbMovie[];
  hasError: boolean;
}


export async function getMovieRecommendations(
  id: string | number,
  language = "es-ES"
): Promise<MovieRecommendationsResult> {
  const token = process.env.TMDB_READ_ACCESS_TOKEN;
  if (!token) {
    return { items: [], hasError: true };
  }

  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return { items: [], hasError: false };
  }

  try {
    const url = `${TMDB_BASE_URL}/movie/${numericId}/recommendations?language=${encodeURIComponent(language)}&page=1`;
    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${token}`, accept: "application/json" },
      next: { revalidate: 3600 },
    });

    if (res.status === 404 || res.status === 400) {
      return { items: [], hasError: false };
    }

    if (!res.ok) {
      return { items: [], hasError: true };
    }

   const data = (await res.json()) as { results?: TmdbMovie[] };
    return {
      items: (data.results ?? []).slice(0, 5),
      hasError: false,
    };
  } catch {
    return { items: [], hasError: true };
  }
}