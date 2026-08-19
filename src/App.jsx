import { useEffect, useState } from 'react';
import SearchBar from './components/SearchBar.jsx';
import MovieGrid from './components/MovieGrid.jsx';
import MovieModal from './components/MovieModal.jsx';
import { getPopularMovies, searchMovies } from './api/tmdb.js';

export default function App() {
  const [movies, setMovies] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | success | error
  const [errorMessage, setErrorMessage] = useState('');
  const [query, setQuery] = useState('');
  const [selectedMovieId, setSelectedMovieId] = useState(null);

  // Carrega os filmes em alta assim que a página abre.
  useEffect(() => {
    loadPopular();
  }, []);

  function loadPopular() {
    setStatus('loading');
    setQuery('');
    getPopularMovies()
      .then((data) => {
        setMovies(data.results);
        setStatus('success');
      })
      .catch((error) => {
        setErrorMessage(error.message);
        setStatus('error');
      });
  }

  function handleSearch(searchTerm) {
    if (!searchTerm) {
      loadPopular();
      return;
    }

    setStatus('loading');
    setQuery(searchTerm);
    searchMovies(searchTerm)
      .then((data) => {
        setMovies(data.results);
        setStatus('success');
      })
      .catch((error) => {
        setErrorMessage(error.message);
        setStatus('error');
      });
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="sprocket-row" aria-hidden="true"></div>
        <h1>Rolo</h1>
        <p className="tagline">Seu catálogo de filmes, direto do TMDB.</p>
        <SearchBar onSearch={handleSearch} />
      </header>

      <main className="app-main">
        <h2 className="section-title">
          {query ? `Resultados para "${query}"` : 'Em alta agora'}
        </h2>
        <MovieGrid
          movies={movies}
          status={status}
          errorMessage={errorMessage}
          onSelect={setSelectedMovieId}
        />
      </main>

      {selectedMovieId && (
        <MovieModal
          movieId={selectedMovieId}
          onClose={() => setSelectedMovieId(null)}
        />
      )}

      <footer className="app-footer">
        <span>Dados fornecidos por TMDB — projeto de portfólio, sem fins comerciais.</span>
      </footer>
    </div>
  );
}
