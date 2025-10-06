import { Heart } from 'lucide-react';
import { Movie, getImageUrl } from '../lib/tmdb';
import { useFavorites } from '../hooks/useFavorites';
import { useAuth } from '../contexts/AuthContext';

interface MovieCardProps {
  movie: Movie;
  onAuthRequired?: () => void;
}

export const MovieCard = ({ movie, onAuthRequired }: MovieCardProps) => {
  const { user } = useAuth();
  const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites();
  const favorite = isFavorite(movie.id);

  const handleFavoriteClick = async (e: React.MouseEvent) => {
    e.preventDefault();

    if (!user) {
      onAuthRequired?.();
      return;
    }

    try {
      if (favorite) {
        await removeFromFavorites(movie.id);
      } else {
        await addToFavorites(movie.id, movie.title, movie.poster_path);
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
    }
  };

  return (
    <div className="group relative overflow-hidden rounded-lg bg-neutral-900 transition-transform duration-300 hover:scale-105">
      <div className="aspect-[2/3] w-full overflow-hidden">
        <img
          src={getImageUrl(movie.poster_path)}
          alt={movie.title}
          className="h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-75"
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="text-lg font-semibold text-white mb-2">{movie.title}</h3>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm text-yellow-400">★ {movie.vote_average.toFixed(1)}</span>
              <span className="text-sm text-neutral-400">{movie.release_date?.split('-')[0]}</span>
            </div>
            <button
              onClick={handleFavoriteClick}
              className="rounded-full bg-black/50 p-2 transition-colors hover:bg-black/70"
            >
              <Heart
                className={`h-5 w-5 ${favorite ? 'fill-red-500 text-red-500' : 'text-white'}`}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
