import { Film, Heart, LogOut, LogIn, Search } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useState } from 'react';

interface HeaderProps {
  onSearch: (query: string) => void;
  onShowFavorites: () => void;
  onShowHome: () => void;
  showingFavorites: boolean;
  onLoginClick: () => void;
}

export const Header = ({ onSearch, onShowFavorites, onShowHome, showingFavorites, onLoginClick }: HeaderProps) => {
  const { user, signOut } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          <button
            onClick={onShowHome}
            className="flex items-center gap-2 text-red-600 hover:text-red-500 transition-colors"
          >
            <Film className="h-8 w-8" />
            <span className="text-2xl font-bold">CinéFlix</span>
          </button>

          <form onSubmit={handleSearch} className="flex-1 max-w-xl">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher des films..."
                className="w-full rounded-full bg-neutral-900 py-2 pl-10 pr-4 text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-red-600"
              />
            </div>
          </form>

          <div className="flex items-center gap-2">
            <button
              onClick={showingFavorites ? onShowHome : onShowFavorites}
              className={`flex items-center gap-2 rounded-full px-4 py-2 transition-colors ${
                showingFavorites
                  ? 'bg-red-600 text-white'
                  : 'bg-neutral-900 text-white hover:bg-neutral-800'
              }`}
            >
              <Heart className="h-5 w-5" />
              <span>Favoris</span>
            </button>

            {user ? (
              <button
                onClick={signOut}
                className="flex items-center gap-2 rounded-full bg-neutral-900 px-4 py-2 text-white hover:bg-neutral-800 transition-colors"
              >
                <LogOut className="h-5 w-5" />
                <span>Déconnexion</span>
              </button>
            ) : (
              <button
                onClick={onLoginClick}
                className="flex items-center gap-2 rounded-full bg-red-600 px-4 py-2 text-white hover:bg-red-700 transition-colors"
              >
                <LogIn className="h-5 w-5" />
                <span>Connexion</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
