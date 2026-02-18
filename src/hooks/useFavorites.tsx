"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  ReactNode,
} from "react";
import { FavoriteMovie } from "@/types/movie";

const STORAGE_KEY = "movie-explorer-favorites";

interface FavoritesContextType {
  favorites: FavoriteMovie[];
  isFavorite: (movieId: number) => boolean;
  addFavorite: (movie: Omit<FavoriteMovie, "rating" | "note" | "addedAt">) => void;
  removeFavorite: (movieId: number) => void;
  updateFavorite: (movieId: number, updates: { rating?: number; note?: string }) => void;
  getFavorite: (movieId: number) => FavoriteMovie | undefined;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<FavoriteMovie[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Load favorites from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setFavorites(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to load favorites:", e);
    }
    setLoaded(true);
  }, []);

  // Persist favorites to localStorage whenever they change
  useEffect(() => {
    if (loaded) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
      } catch (e) {
        console.error("Failed to save favorites:", e);
      }
    }
  }, [favorites, loaded]);

  const isFavorite = useCallback(
    (movieId: number) => favorites.some((f) => f.id === movieId),
    [favorites]
  );

  const getFavorite = useCallback(
    (movieId: number) => favorites.find((f) => f.id === movieId),
    [favorites]
  );

  const addFavorite = useCallback(
    (movie: Omit<FavoriteMovie, "rating" | "note" | "addedAt">) => {
      setFavorites((prev) => {
        if (prev.some((f) => f.id === movie.id)) return prev;
        return [
          ...prev,
          { ...movie, rating: 0, note: "", addedAt: new Date().toISOString() },
        ];
      });
    },
    []
  );

  const removeFavorite = useCallback((movieId: number) => {
    setFavorites((prev) => prev.filter((f) => f.id !== movieId));
  }, []);

  const updateFavorite = useCallback(
    (movieId: number, updates: { rating?: number; note?: string }) => {
      setFavorites((prev) =>
        prev.map((f) => (f.id === movieId ? { ...f, ...updates } : f))
      );
    },
    []
  );

  return (
    <FavoritesContext.Provider
      value={{ favorites, isFavorite, addFavorite, removeFavorite, updateFavorite, getFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites must be used within a FavoritesProvider");
  }
  return context;
}
