import { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Header } from './components/Header';
import { MovieCard } from './components/MovieCard';
import { AuthModal } from './components/AuthModal';
import { fetchPopularMovies, fetchTrendingMovies, searchMovies, Movie, getImageUrl } from './lib/tmdb';
import { useFavorites } from './hooks/useFavorites';
import { Loader2 } from 'lucide-react';

function AppContent() {
  const { user } = useAuth();
  const { favorites } = useFavorites();
  const [movies, setMovies] = useState<Movie[]>([]);
  const [featuredMovie, setFeaturedMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showingFavorites, setShowingFavorites] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadMovies();
  }, []);

  const loadMovies = async () => {
    setLoading(true);
    try {
      const [trending, popular] = await Promise.all([
        fetchTrendingMovies(),
        fetchPopularMovies(),
      ]);
      setFeaturedMovie(trending.results[0] || null);
      setMovies(popular.results);
      setShowingFavorites(false);
      setSearchQuery('');
    } catch (error) {
      console.error('Error loading movies:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query: string) => {
    if (!query.trim()) {
      loadMovies();
      return;
    }

    setLoading(true);
    setSearchQuery(query);
    try {
      const results = await searchMovies(query);
      setMovies(results.results);
      setFeaturedMovie(null);
      setShowingFavorites(false);
    } catch (error) {
      console.error('Error searching movies:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleShowFavorites = () => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }
    setShowingFavorites(true);
    setFeaturedMovie(null);
  };

  const handleShowHome = () => {
    loadMovies();
  };


  const displayMovies = showingFavorites
    ? favorites.map(fav => ({
        id: fav.movie_id,
        title: fav.movie_title,
        poster_path: fav.movie_poster,
        backdrop_path: null,
        overview: '',
        release_date: '',
        vote_average: 0,
      }))
    : movies;

  return (
    <div className="min-h-screen bg-black">
      <Header
        onSearch={handleSearch}
        onShowFavorites={handleShowFavorites}
        onShowHome={handleShowHome}
        showingFavorites={showingFavorites}
        onLoginClick={() => setShowAuthModal(true)}
      />

      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />

      {featuredMovie && !showingFavorites && !searchQuery && (
        <div className="relative h-[70vh] w-full">
          <div className="absolute inset-0">
            <img
              src={getImageUrl(featuredMovie.backdrop_path, 'original')}
              alt={featuredMovie.title}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-8 container mx-auto">
            <h1 className="text-5xl font-bold text-white mb-4">{featuredMovie.title}</h1>
            <p className="max-w-2xl text-lg text-neutral-200 mb-6">
              {featuredMovie.overview}
            </p>
            <div className="flex items-center gap-4">
              <span className="text-yellow-400 text-lg">
                ★ {featuredMovie.vote_average.toFixed(1)}
              </span>
              <span className="text-neutral-300">
                {featuredMovie.release_date?.split('-')[0]}
              </span>
            </div>
          </div>
        </div>
      )}

      <div className={`container mx-auto px-4 ${featuredMovie && !showingFavorites && !searchQuery ? 'py-8' : 'pt-24 pb-8'}`}>
        <h2 className="text-3xl font-bold text-white mb-6">
          {showingFavorites
            ? 'Mes Favoris'
            : searchQuery
            ? `Résultats pour "${searchQuery}"`
            : 'Films Populaires'}
        </h2>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-12 w-12 animate-spin text-red-600" />
          </div>
        ) : displayMovies.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-xl text-neutral-400">
              {showingFavorites
                ? 'Aucun film dans vos favoris'
                : 'Aucun film trouvé'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {displayMovies.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                onAuthRequired={() => setShowAuthModal(true)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
