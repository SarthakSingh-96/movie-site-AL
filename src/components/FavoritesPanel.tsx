"use client";

import { useFavorites } from "@/hooks/useFavorites";
import FavoriteCard from "./FavoriteCard";

interface FavoritesPanelProps {
  onSelect: (movieId: number) => void;
}

export default function FavoritesPanel({ onSelect }: FavoritesPanelProps) {
  const { favorites } = useFavorites();

  if (favorites.length === 0) {
    return (
      <div className="text-center py-12">
        <svg className="w-16 h-16 mx-auto text-gray-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
          />
        </svg>
        <h3 className="text-gray-400 text-lg font-medium mb-2">No favorites yet</h3>
        <p className="text-gray-500 text-sm">Search for movies and click the heart icon to add them to your favorites.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-2">
        <p className="text-gray-400 text-sm">{favorites.length} movie{favorites.length !== 1 ? "s" : ""} saved</p>
      </div>
      {favorites.map((fav) => (
        <FavoriteCard key={fav.id} favorite={fav} onSelect={onSelect} />
      ))}
    </div>
  );
}
