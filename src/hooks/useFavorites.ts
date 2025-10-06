import { useState, useEffect } from 'react';
import { supabase, Favorite } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

export const useFavorites = () => {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchFavorites = async () => {
    if (!user) {
      setFavorites([]);
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('favorites')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setFavorites(data || []);
    } catch (error) {
      console.error('Error fetching favorites:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFavorites();
  }, [user]);

  const addToFavorites = async (movieId: number, movieTitle: string, moviePoster: string | null) => {
    if (!user) throw new Error('Must be logged in to add favorites');

    const { error } = await supabase
      .from('favorites')
      .insert({
        user_id: user.id,
        movie_id: movieId,
        movie_title: movieTitle,
        movie_poster: moviePoster,
      });

    if (error) throw error;
    await fetchFavorites();
  };

  const removeFromFavorites = async (movieId: number) => {
    if (!user) throw new Error('Must be logged in to remove favorites');

    const { error } = await supabase
      .from('favorites')
      .delete()
      .eq('user_id', user.id)
      .eq('movie_id', movieId);

    if (error) throw error;
    await fetchFavorites();
  };

  const isFavorite = (movieId: number) => {
    return favorites.some(fav => fav.movie_id === movieId);
  };

  return {
    favorites,
    loading,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
  };
};
