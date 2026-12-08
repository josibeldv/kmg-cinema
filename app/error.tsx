"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section style={{ padding: "2rem 0" }}>
      <h2>Ocurrió un problema al cargar los datos</h2>
      <p className="card-meta" style={{ marginTop: "0.5rem" }}>
        {error.message || "No se pudo conectar con el servicio de películas."}
      </p>
      <button type="button" onClick={() => reset()} className="btn-action" style={{ marginTop: "1rem" }}>
        Reintentar
      </button>
    </section>
  );
}