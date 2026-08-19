import { useEffect, useState } from 'react';
import { getMovieDetails, IMAGE_BASE } from '../api/tmdb.js';

export default function MovieModal({ movieId, onClose }) {
  const [movie, setMovie] = useState(null);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    let cancelled = false;

    setStatus('loading');
    getMovieDetails(movieId)
      .then((data) => {
        if (!cancelled) {
          setMovie(data);
          setStatus('success');
        }
      })
      .catch(() => {
        if (!cancelled) setStatus('error');
      });

    return () => {
      cancelled = true;
    };
  }, [movieId]);

  // Fecha o modal com a tecla Esc — pequeno detalhe de acessibilidade.
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        role="dialog"
        aria-modal="true"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose} aria-label="Fechar">
          ×
        </button>

        {status === 'loading' && <p className="state-message">Carregando detalhes...</p>}
        {status === 'error' && (
          <p className="state-message state-error">
            Não foi possível carregar os detalhes deste filme.
          </p>
        )}

        {status === 'success' && movie && (
          <div className="modal-body">
            {movie.poster_path && (
              <img
                className="modal-poster"
                src={`${IMAGE_BASE}${movie.poster_path}`}
                alt={`Pôster de ${movie.title}`}
              />
            )}
            <div className="modal-info">
              <h2>{movie.title}</h2>
              <div className="modal-meta">
                <span>{movie.release_date?.slice(0, 4) || '—'}</span>
                <span>·</span>
                <span>{movie.runtime ? `${movie.runtime} min` : '—'}</span>
                <span>·</span>
                <span>★ {movie.vote_average?.toFixed(1) || '—'}</span>
              </div>
              <div className="modal-genres">
                {movie.genres?.map((genre) => (
                  <span key={genre.id} className="genre-pill">
                    {genre.name}
                  </span>
                ))}
              </div>
              <p className="modal-overview">
                {movie.overview || 'Sem sinopse disponível.'}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
