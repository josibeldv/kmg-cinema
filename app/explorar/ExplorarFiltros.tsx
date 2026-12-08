"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { TmdbGenre } from "../services/tmdb";

interface ExplorarFiltrosProps {
  genres: TmdbGenre[];
  initialQuery: string;
  initialGenre: string;
  initialYear: string;
  initialSort: string;
}

export default function ExplorarFiltros({
  genres,
  initialQuery,
  initialGenre,
  initialYear,
  initialSort,
}: ExplorarFiltrosProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [genre, setGenre] = useState(initialGenre);
  const [year, setYear] = useState(initialYear);
  const [sort, setSort] = useState(initialSort || "popularity.desc");

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      router.push("/explorar");
      return;
    }
    setGenre("");
    setYear("");
    const params = new URLSearchParams({ q: trimmed, page: "1" });
    router.push(`/explorar?${params.toString()}`);
  };

  const handleDiscoverChange = (nextGenre: string, nextYear: string, nextSort: string) => {
    setQuery("");
    const params = new URLSearchParams({ page: "1" });
    if (nextGenre) params.set("genre", nextGenre);
    if (nextYear) params.set("year", nextYear);
    if (nextSort && nextSort !== "popularity.desc") params.set("sort", nextSort);
    router.push(`/explorar?${params.toString()}`);
  };

  const handleClear = () => {
    setQuery("");
    setGenre("");
    setYear("");
    setSort("popularity.desc");
    router.push("/explorar");
  };

  return (
    <div className="explore-panel">
      {/* Modo 1: Búsqueda por título (A5) */}
      <form onSubmit={handleSearchSubmit} className="filter-row">
        <div className="field-group" style={{ flex: 1 }}>
          <label htmlFor="search-title">Buscar por título</label>
          <input
            id="search-title"
            type="text"
            className="control-input"
            placeholder="Ej. Inception, Batman..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <button type="submit" className="btn-action">
          Buscar
        </button>
      </form>

      {/* Modo 2: Descubrir por género, año y orden (A6 + A7) */}
      <div className="filter-row">
        <div className="field-group">
          <label htmlFor="filter-genre">Género</label>
          <select
            id="filter-genre"
            className="control-input"
            value={genre}
            onChange={(e) => {
              const val = e.target.value;
              setGenre(val);
              handleDiscoverChange(val, year, sort);
            }}
          >
            <option value="">Todos los géneros</option>
            {genres.map((g) => (
              <option key={g.id} value={String(g.id)}>
                {g.name}
              </option>
            ))}
          </select>
        </div>

        <div className="field-group">
          <label htmlFor="filter-year">Año</label>
          <input
            id="filter-year"
            type="number"
            min="1900"
            max="2030"
            placeholder="Ej. 2024"
            className="control-input"
            value={year}
            onChange={(e) => {
              const val = e.target.value;
              setYear(val);
              if (val.length === 4 || val === "") {
                handleDiscoverChange(genre, val, sort);
              }
            }}
          />
        </div>

        <div className="field-group">
          <label htmlFor="filter-sort">Ordenar por</label>
          <select
            id="filter-sort"
            className="control-input"
            value={sort}
            onChange={(e) => {
              const val = e.target.value;
              setSort(val);
              handleDiscoverChange(genre, year, val);
            }}
          >
            <option value="popularity.desc">Más populares</option>
            <option value="vote_average.desc">Mejor calificadas</option>
            <option value="primary_release_date.desc">Más recientes</option>
          </select>
        </div>

        <button type="button" onClick={handleClear} className="btn-secondary">
          Limpiar
        </button>
      </div>
    </div>
  );
}