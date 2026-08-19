// Camada de acesso à API do TMDB (The Movie Database).
//
// A chave de API fica numa variável de ambiente (não no código!),
// carregada do arquivo .env através do import.meta.env do Vite.
// Veja o .env.example para saber como configurar a sua.

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

// Base para montar a URL de cada pôster. "w500" é a largura em pixels;
// o TMDB oferece várias, mas w500 é um bom equilíbrio qualidade/peso.
export const IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';

function assertApiKey() {
  if (!API_KEY) {
    throw new Error(
      'Chave da API do TMDB não encontrada. Crie um arquivo .env na raiz do projeto com VITE_TMDB_API_KEY=sua_chave (veja o .env.example).'
    );
  }
}

async function tmdbFetch(path, params = {}) {
  assertApiKey();

  const url = new URL(`${BASE_URL}${path}`);
  url.searchParams.set('api_key', API_KEY);
  url.searchParams.set('language', 'pt-BR');
  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.set(key, value);
  });

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Erro ao buscar dados do TMDB (status ${response.status})`);
  }

  return response.json();
}

// Lista os filmes em alta no momento — usado como tela inicial,
// antes do usuário pesquisar qualquer coisa.
export function getPopularMovies(page = 1) {
  return tmdbFetch('/movie/popular', { page });
}

// Busca filmes por texto digitado pelo usuário.
export function searchMovies(query, page = 1) {
  return tmdbFetch('/search/movie', { query, page });
}

// Detalhes completos de um filme específico, usados no modal.
export function getMovieDetails(id) {
  return tmdbFetch(`/movie/${id}`);
}
