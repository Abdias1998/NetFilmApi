const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p'; 

export interface Movie {
  id: number;
  title: string;
  poster_path: string | null;
  backdrop_path: string | null;
  overview: string;
  release_date: string;
  vote_average: number;
}

export interface TMDBResponse {
  results: Movie[];
  page: number;
  total_pages: number;
  total_results: number;
}

export const getImageUrl = (path: string | null, size: string = 'w500') => {
  if (!path) return 'https://via.placeholder.com/500x750?text=No+Image';
  return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
};

export const fetchPopularMovies = async (page: number = 1): Promise<TMDBResponse> => {
  const response = await fetch(
    `${TMDB_BASE_URL}/movie/popular?api_key=${TMDB_API_KEY}&page=${page}&language=fr-FR`
  );
  if (!response.ok) throw new Error('Failed to fetch movies');
  return response.json();
};

export const fetchTrendingMovies = async (): Promise<TMDBResponse> => {
  const response = await fetch(
    `${TMDB_BASE_URL}/trending/movie/week?api_key=${TMDB_API_KEY}&language=fr-FR`
  );
  if (!response.ok) throw new Error('Failed to fetch trending movies');
  return response.json();
};

export const searchMovies = async (query: string, page: number = 1): Promise<TMDBResponse> => {
  const response = await fetch(
    `${TMDB_BASE_URL}/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(query)}&page=${page}&language=fr-FR`
  );
  if (!response.ok) throw new Error('Failed to search movies');
  return response.json();
};
