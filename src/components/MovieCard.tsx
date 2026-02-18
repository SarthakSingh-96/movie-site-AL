"use client";

import Image from "next/image";
import { Movie } from "@/types/movie";
import { getPosterUrl, formatYear, truncateText } from "@/lib/utils";
import { useFavorites } from "@/hooks/useFavorites";

interface MovieCardProps {
  movie: Movie;
  onSelect: (movieId: number) => void;
}

export default function MovieCard({ movie, onSelect }: MovieCardProps) {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const favorited = isFavorite(movie.id);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (favorited) {
      removeFavorite(movie.id);
    } else {
      addFavorite({
        id: movie.id,
        title: movie.title,
        poster_path: movie.poster_path,
        release_date: movie.release_date,
        overview: movie.overview,
      });
    }
  };

  return (
    <div
      onClick={() => onSelect(movie.id)}
      className="group bg-gray-800 rounded-lg overflow-hidden cursor-pointer hover:ring-2 hover:ring-blue-500 transition-all hover:scale-[1.02]"
    >
      <div className="relative aspect-[2/3] bg-gray-900">
        <Image
          src={getPosterUrl(movie.poster_path)}
          alt={movie.title}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          className="object-cover"
          unoptimized
        />
        <button
          onClick={handleFavoriteClick}
          className={`absolute top-2 right-2 p-2 rounded-full backdrop-blur-sm transition-all ${
            favorited
              ? "bg-red-500/80 text-white"
              : "bg-black/50 text-gray-300 hover:text-white hover:bg-black/70"
          }`}
          title={favorited ? "Remove from favorites" : "Add to favorites"}
        >
          <svg className="w-5 h-5" fill={favorited ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </button>
      </div>
      <div className="p-3">
        <h3 className="font-semibold text-white text-sm leading-tight mb-1 group-hover:text-blue-400 transition-colors">
          {movie.title}
        </h3>
        <p className="text-gray-400 text-xs mb-2">{formatYear(movie.release_date)}</p>
        {movie.overview && (
          <p className="text-gray-500 text-xs leading-relaxed">
            {truncateText(movie.overview, 100)}
          </p>
        )}
      </div>
    </div>
  );
}
