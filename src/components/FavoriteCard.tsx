"use client";

import Image from "next/image";
import { FavoriteMovie } from "@/types/movie";
import { useFavorites } from "@/hooks/useFavorites";
import { getPosterUrl, formatYear } from "@/lib/utils";
import StarRating from "./StarRating";
import { useState } from "react";

interface FavoriteCardProps {
  favorite: FavoriteMovie;
  onSelect: (movieId: number) => void;
}

export default function FavoriteCard({ favorite, onSelect }: FavoriteCardProps) {
  const { removeFavorite, updateFavorite } = useFavorites();
  const [note, setNote] = useState(favorite.note);
  const [isEditingNote, setIsEditingNote] = useState(false);

  const handleSaveNote = () => {
    updateFavorite(favorite.id, { note });
    setIsEditingNote(false);
  };

  const handleRatingChange = (rating: number) => {
    updateFavorite(favorite.id, { rating });
  };

  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden flex flex-col sm:flex-row">
      {/* Poster - clickable */}
      <div
        onClick={() => onSelect(favorite.id)}
        className="relative w-full sm:w-32 aspect-[2/3] sm:aspect-auto sm:h-48 flex-shrink-0 cursor-pointer bg-gray-900"
      >
        <Image
          src={getPosterUrl(favorite.poster_path, "w185")}
          alt={favorite.title}
          fill
          sizes="128px"
          className="object-cover"
          unoptimized
        />
      </div>

      {/* Info */}
      <div className="flex-1 p-4 flex flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3
              onClick={() => onSelect(favorite.id)}
              className="font-semibold text-white cursor-pointer hover:text-blue-400 transition-colors"
            >
              {favorite.title}
            </h3>
            <p className="text-gray-400 text-sm">{formatYear(favorite.release_date)}</p>
          </div>
          <button
            onClick={() => removeFavorite(favorite.id)}
            className="p-1.5 text-gray-400 hover:text-red-400 transition-colors flex-shrink-0"
            title="Remove from favorites"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-400">Your rating:</span>
          <StarRating rating={favorite.rating} onChange={handleRatingChange} size="sm" />
        </div>

        {/* Note */}
        <div>
          {isEditingNote ? (
            <div className="flex gap-2">
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Add a personal note..."
                className="flex-1 px-3 py-1.5 bg-gray-700 border border-gray-600 rounded text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
                onKeyDown={(e) => e.key === "Enter" && handleSaveNote()}
                autoFocus
              />
              <button
                onClick={handleSaveNote}
                className="px-3 py-1.5 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors"
              >
                Save
              </button>
              <button
                onClick={() => { setNote(favorite.note); setIsEditingNote(false); }}
                className="px-3 py-1.5 bg-gray-700 text-gray-300 text-sm rounded hover:bg-gray-600 transition-colors"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              onClick={() => setIsEditingNote(true)}
              className="text-sm text-gray-400 hover:text-gray-300 transition-colors text-left"
            >
              {favorite.note || "📝 Add a note..."}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
