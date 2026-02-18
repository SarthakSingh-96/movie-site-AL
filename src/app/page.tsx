"use client";

import { useState, useCallback } from "react";
import SearchBar from "@/components/SearchBar";
import MovieGrid from "@/components/MovieGrid";
import MovieDetailModal from "@/components/MovieDetailModal";
import FavoritesPanel from "@/components/FavoritesPanel";
import Pagination from "@/components/Pagination";
import { useMovieSearch } from "@/hooks/useMovieSearch";
import { useTrendingMovies } from "@/hooks/useTrendingMovies";

type Tab = "search" | "favorites";

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>("search");
  const [selectedMovieId, setSelectedMovieId] = useState<number | null>(null);
  const { results, loading, error, page, totalPages, totalResults, hasSearched, search, nextPage, prevPage } =
    useMovieSearch();
  const { movies: trendingMovies, loading: trendingLoading, error: trendingError } = useTrendingMovies();

  const handleSelect = useCallback((movieId: number) => {
    setSelectedMovieId(movieId);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedMovieId(null);
  }, []);

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <span className="text-2xl">🎬</span>
            Movie Explorer
          </h1>
          <nav className="flex gap-1 bg-gray-800 rounded-lg p-1">
            <button
              onClick={() => setActiveTab("search")}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === "search"
                  ? "bg-blue-600 text-white"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Search
            </button>
            <button
              onClick={() => setActiveTab("favorites")}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === "favorites"
                  ? "bg-blue-600 text-white"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              ♥ Favorites
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === "search" && (
          <>
            <div className="mb-8">
              <SearchBar onSearch={search} loading={loading} />
            </div>

            {/* Error state */}
            {error && (
              <div className="max-w-2xl mx-auto mb-8 p-4 bg-red-900/20 border border-red-800 rounded-lg text-center">
                <p className="text-red-400">{error}</p>
              </div>
            )}

            {/* Loading state */}
            {loading && (
              <div className="flex items-center justify-center py-20">
                <div className="flex flex-col items-center gap-4">
                  <svg className="w-10 h-10 animate-spin text-blue-500" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  <p className="text-gray-400">Searching movies...</p>
                </div>
              </div>
            )}

            {/* Results */}
            {!loading && !error && results.length > 0 && (
              <>
                <div className="mb-4 text-sm text-gray-400">
                  Found {totalResults.toLocaleString()} result{totalResults !== 1 ? "s" : ""}
                </div>
                <MovieGrid movies={results} onSelect={handleSelect} />
                <Pagination
                  page={page}
                  totalPages={totalPages}
                  onNext={nextPage}
                  onPrev={prevPage}
                  loading={loading}
                />
              </>
            )}

            {/* No results state */}
            {!loading && !error && hasSearched && results.length === 0 && (
              <div className="text-center py-20">
                <svg className="w-16 h-16 mx-auto text-gray-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="text-gray-400 text-lg font-medium mb-2">No movies found</h3>
                <p className="text-gray-500 text-sm">Try a different search term.</p>
              </div>
            )}

            {/* Initial state – show trending movies */}
            {!loading && !error && !hasSearched && (
              <div>
                <div className="text-center mb-8">
                  <h2 className="text-gray-300 text-xl font-medium mb-1">Discover your next favorite movie</h2>
                  <p className="text-gray-500">Search by title, or explore what&apos;s trending this week.</p>
                </div>

                {/* Trending section */}
                <div className="mb-4 flex items-center gap-2">
                  <span className="text-lg">🔥</span>
                  <h3 className="text-lg font-semibold text-white">Trending This Week</h3>
                </div>

                {trendingLoading && (
                  <div className="flex items-center justify-center py-16">
                    <div className="flex flex-col items-center gap-4">
                      <svg className="w-8 h-8 animate-spin text-blue-500" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      <p className="text-gray-400 text-sm">Loading trending movies...</p>
                    </div>
                  </div>
                )}

                {trendingError && (
                  <div className="text-center py-12">
                    <p className="text-gray-500 text-sm">{trendingError}</p>
                  </div>
                )}

                {!trendingLoading && !trendingError && trendingMovies.length > 0 && (
                  <MovieGrid movies={trendingMovies} onSelect={handleSelect} />
                )}
              </div>
            )}
          </>
        )}

        {activeTab === "favorites" && (
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Your Favorites</h2>
            <FavoritesPanel onSelect={handleSelect} />
          </div>
        )}
      </main>

      {/* Movie Detail Modal */}
      <MovieDetailModal movieId={selectedMovieId} onClose={handleCloseModal} />
    </div>
  );
}
