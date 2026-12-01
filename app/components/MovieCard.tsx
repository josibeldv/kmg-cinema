// Tarjeta de película con interfaz tipada y soporte para afiche nulo
export interface Pelicula {
  id: number;
  titulo: string;
  anio: number;
  calificacion: number;
  afiche: string | null;
}

interface MovieCardProps {
  pelicula: Pelicula;
}

export function MovieCard({ pelicula }: MovieCardProps) {
  return (
    <article>
      <h2>{pelicula.titulo}</h2>
      <p>Año: {pelicula.anio}</p>
      <p>Calificación: {pelicula.calificacion} / 10</p>
      {pelicula.afiche ? (
        <img src={pelicula.afiche} alt={`Afiche de ${pelicula.titulo}`} />
      ) : (
        <p>Sin afiche disponible</p>
      )}
    </article>
  );
}