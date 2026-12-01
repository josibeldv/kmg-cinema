// Renderiza dos películas distintas con el mismo componente MovieCard
import styles from "./page.module.css";
import { MovieCard, type Pelicula } from "./components/MovieCard";

const peliculas: Pelicula[] = [
  {
    id: 1,
    titulo: "Ruta Estelar",
    anio: 2025,
    calificacion: 8.6,
    afiche: null,
  },
  {
    id: 2,
    titulo: "Noche de Estreno",
    anio: 2026,
    calificacion: 9.0,
    afiche: null,
  },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>KMG Cinema</h1>
        <section>
          {peliculas.map((pelicula) => (
            <MovieCard key={pelicula.id} pelicula={pelicula} />
          ))}
        </section>
      </main>
    </div>
  );
}