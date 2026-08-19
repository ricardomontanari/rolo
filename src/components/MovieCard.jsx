import { IMAGE_BASE } from '../api/tmdb.js';

export default function MovieCard({ movie, onSelect }) {
  const year = movie.release_date ? movie.release_date.slice(0, 4) : '—';
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : '—';

  return (
    <button className="movie-card" onClick={() => onSelect(movie.id)}>
      <div className="poster-frame">
        {movie.poster_path ? (
          <img
            src={`${IMAGE_BASE}${movie.poster_path}`}
            alt={`Pôster de ${movie.title}`}
            loading="lazy"
          />
        ) : (
          <div className="poster-placeholder">Sem pôster</div>
        )}
        <span className="rating-badge">★ {rating}</span>
      </div>
      <h3 className="movie-title">{movie.title}</h3>
      <span className="movie-year">{year}</span>
    </button>
  );
}
