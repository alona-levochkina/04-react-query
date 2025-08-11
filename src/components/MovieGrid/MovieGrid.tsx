import { useState } from "react";
import type { Movie } from "../../types/movie";
import css from "./MovieGrid.module.css";

interface MovieGridProps {
  movies: Movie[];
  onSelect: (movie: Movie) => void;
}

const MovieGrid = ({ movies, onSelect }: MovieGridProps) => {
  const handleCardClick = (movie: Movie) => {
    onSelect(movie);
  };

  const getImageUrl = (posterPath: string | null) => {
    if (!posterPath) {
      return " ";
    }
    return `https://image.tmdb.org/t/p/w500${posterPath}`;
  };
  const [failedImages, setFailedImages] = useState<Set<number>>(new Set());

  const handleImageError = (movieId: number) => {
    setFailedImages((prev) => new Set(prev).add(movieId));
  };

  const handleImageLoad = (movieId: number) => {
    setFailedImages((prev) => {
      const newSet = new Set(prev);
      newSet.delete(movieId);
      return newSet;
    });
  };

  return (
    <ul className={css.grid}>
      {movies
        .filter((movie) => !failedImages.has(movie.id))
        .map((movie) => (
          <li key={movie.id}>
            <div
              className={css.card}
              onClick={() => handleCardClick(movie)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  handleCardClick(movie);
                }
              }}>
              <img
                className={css.image}
                src={getImageUrl(movie.poster_path)}
                alt={movie.title}
                loading="lazy"
                onError={() => handleImageError(movie.id)}
                onLoad={() => handleImageLoad(movie.id)}
              />

              <h2 className={css.title}>{movie.title}</h2>
            </div>
          </li>
        ))}
    </ul>
  );
};

export default MovieGrid;
