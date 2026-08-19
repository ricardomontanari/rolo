import MovieCard from './MovieCard.jsx';

export default function MovieGrid({ movies, status, errorMessage, onSelect }) {
  if (status === 'loading') {
    return <p className="state-message">Carregando filmes...</p>;
  }

  if (status === 'error') {
    return <p className="state-message state-error">{errorMessage}</p>;
  }

  if (status === 'success' && movies.length === 0) {
    return <p className="state-message">Nenhum filme encontrado para essa busca.</p>;
  }

  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} onSelect={onSelect} />
      ))}
    </div>
  );
}
