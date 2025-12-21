import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface FavoriteEvent {
  id: string;
  title: string;
  artist: string;
  date: string;
  venue: string;
  image: string;
  minPrice: number;
}

interface FavoritesState {
  favorites: FavoriteEvent[];
  addFavorite: (event: FavoriteEvent) => void;
  removeFavorite: (eventId: string) => void;
  isFavorite: (eventId: string) => boolean;
  getFavoriteCount: () => number;
  clearFavorites: () => void;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favorites: [],
      
      addFavorite: (event) => {
        const currentFavorites = get().favorites;
        if (!currentFavorites.find(fav => fav.id === event.id)) {
          set({ favorites: [...currentFavorites, event] });
        }
      },
      
      removeFavorite: (eventId) => {
        set({
          favorites: get().favorites.filter(fav => fav.id !== eventId)
        });
      },
      
      isFavorite: (eventId) => {
        return get().favorites.some(fav => fav.id === eventId);
      },
      
      getFavoriteCount: () => {
        return get().favorites.length;
      },
      
      clearFavorites: () => {
        set({ favorites: [] });
      },
    }),
    {
      name: 'favorites-storage',
    }
  )
);
