"use client";

import { useEffect } from "react";
import Image from "next/image";
import { useMovieDetails } from "@/hooks/useMovieDetails";
import { useFavorites } from "@/hooks/useFavorites";
import { getPosterUrl, formatYear, formatRuntime } from "@/lib/utils";

interface MovieDetailModalProps {
  movieId: number | null;
  onClose: () => void;
}

export default function MovieDetailModal({ movieId, onClose }: MovieDetailModalProps) {
  const { details, loading, error, fetchDetails, clearDetails } = useMovieDetails();
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();

  useEffect(() => {
    if (movieId) {
      fetchDetails(movieId);
    } else {
      clearDetails();
    }
  }, [movieId, fetchDetails, clearDetails]);

  // Close on Escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  if (!movieId) return null;

  const favorited = details ? isFavorite(details.id) : false;

  const handleFavoriteToggle = () => {
    if (!details) return;
    if (favorited) {
      removeFavorite(details.id);
    } else {
      addFavorite({
        id: details.id,
        title: details.title,
        poster_path: details.poster_path,
        release_date: details.release_date,
        overview: details.overview,
      });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

      {/* Modal */}
      <div
        className="relative bg-gray-900 rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {loading && (
          <div className="flex items-center justify-center py-20">
            <svg className="w-8 h-8 animate-spin text-blue-500" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
          </div>
        )}

        {error && (
          <div className="p-8 text-center">
            <div className="text-red-400 mb-4">
              <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <p className="text-red-400 text-lg">{error}</p>
            <button
              onClick={() => movieId && fetchDetails(movieId)}
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        )}

        {details && !loading && (
          <div className="flex flex-col md:flex-row">
            {/* Poster */}
            <div className="relative w-full md:w-80 flex-shrink-0 aspect-[2/3] md:aspect-auto bg-gray-800">
              <Image
                src={getPosterUrl(details.poster_path, "w500")}
                alt={details.title}
                fill
                sizes="(max-width: 768px) 100vw, 320px"
                className="object-cover md:rounded-l-xl"
                unoptimized
              />
            </div>

            {/* Info */}
            <div className="flex-1 p-6">
              <h2 className="text-2xl font-bold text-white mb-1">{details.title}</h2>

              {details.tagline && (
                <p className="text-gray-400 italic mb-4">&ldquo;{details.tagline}&rdquo;</p>
              )}

              <div className="flex flex-wrap gap-3 mb-4 text-sm">
                <span className="px-3 py-1 bg-gray-800 rounded-full text-gray-300">
                  {formatYear(details.release_date)}
                </span>
                <span className="px-3 py-1 bg-gray-800 rounded-full text-gray-300">
                  {formatRuntime(details.runtime)}
                </span>
                {details.vote_average > 0 && (
                  <span className="px-3 py-1 bg-yellow-900/50 rounded-full text-yellow-400">
                    ★ {details.vote_average.toFixed(1)}
                  </span>
                )}
              </div>

              {details.genres && details.genres.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {details.genres.map((g) => (
                    <span key={g.id} className="px-2 py-1 bg-blue-900/30 text-blue-400 text-xs rounded">
                      {g.name}
                    </span>
                  ))}
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-2">Overview</h3>
                <p className="text-gray-300 leading-relaxed">{details.overview || "No overview available."}</p>
              </div>

              <button
                onClick={handleFavoriteToggle}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium transition-colors ${
                  favorited
                    ? "bg-red-600 text-white hover:bg-red-700"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
              >
                <svg className="w-5 h-5" fill={favorited ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
                {favorited ? "Remove from Favorites" : "Add to Favorites"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
