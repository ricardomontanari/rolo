# Rolo — Catálogo de Filmes

Aplicação React que consome a API pública do [TMDB](https://www.themoviedb.org/) (The Movie Database) para buscar e exibir filmes, com tela de detalhes, loading e tratamento de erro.

## Tecnologias utilizadas

- **React 18** + **Vite** — biblioteca e ferramenta de build
- **TMDB API** — dados de filmes (pôsteres, sinopses, avaliações, gêneros)
- **CSS puro** — estilização e responsividade, sem frameworks de UI

## Funcionalidades

- Lista os filmes em alta ao abrir a página
- Busca de filmes por nome
- Modal de detalhes (sinopse, duração, gêneros, nota) ao clicar num filme
- Estados de carregamento, erro e "nenhum resultado encontrado"
- Layout responsivo (grid que se adapta do celular ao desktop)

## Como rodar o projeto localmente

### 1. Pré-requisitos

Ter o [Node.js](https://nodejs.org/) instalado (versão 18 ou superior).

### 2. Instalar as dependências

```bash
npm install
```

### 3. Conseguir sua chave da API do TMDB (gratuita)

1. Crie uma conta em [themoviedb.org](https://www.themoviedb.org/signup)
2. Vá em **Configurações → API** (ou acesse diretamente [themoviedb.org/settings/api](https://www.themoviedb.org/settings/api))
3. Solicite uma chave de API tipo "Developer" — é gratuita e aprovada na hora
4. Copie a **API Key (v3 auth)**

### 4. Configurar a variável de ambiente

Copie o arquivo `.env.example` para um novo arquivo chamado `.env`:

```bash
cp .env.example .env
```

E cole sua chave dentro dele:

```
VITE_TMDB_API_KEY=sua_chave_aqui
```

> O arquivo `.env` nunca deve ser enviado para o GitHub — ele já está no `.gitignore` por segurança, já que a chave é pessoal.

### 5. Rodar o projeto

```bash
npm run dev
```

Acesse o endereço que aparecer no terminal (normalmente `http://localhost:5173`).

## Estrutura do projeto

```
rolo/
├── src/
│   ├── api/
│   │   └── tmdb.js          # Funções que chamam a API do TMDB
│   ├── components/
│   │   ├── SearchBar.jsx    # Campo de busca
│   │   ├── MovieCard.jsx    # Card individual de filme
│   │   ├── MovieGrid.jsx    # Grade de resultados + estados
│   │   └── MovieModal.jsx   # Modal com detalhes do filme
│   ├── App.jsx               # Componente principal
│   ├── main.jsx               # Ponto de entrada React
│   └── index.css              # Estilos
├── index.html
├── package.json
└── .env.example
```

## Publicando (Vercel)

Ao importar este repositório na Vercel, adicione a variável de ambiente `VITE_TMDB_API_KEY` no painel do projeto (**Settings → Environment Variables**) com o valor da sua chave — ela não vai junto no código, então precisa ser configurada lá também.

## Autor

Desenvolvido por **Ricardo Montanari** como parte do portfólio de desenvolvimento front-end.
