"use client";

import { useState, useCallback } from "react";
import { Movie, SearchResponse } from "@/types/movie";

export function useMovieSearch() {
  const [results, setResults] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalResults, setTotalResults] = useState(0);
  const [hasSearched, setHasSearched] = useState(false);

  const search = useCallback(async (searchQuery: string, searchPage: number = 1) => {
    if (!searchQuery.trim()) {
      setResults([]);
      setError(null);
      setHasSearched(false);
      return;
    }

    setLoading(true);
    setError(null);
    setQuery(searchQuery);
    setPage(searchPage);
    setHasSearched(true);

    try {
      const res = await fetch(
        `/api/movies/search?query=${encodeURIComponent(searchQuery)}&page=${searchPage}`
      );

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || `Search failed (${res.status})`);
      }

      const data: SearchResponse = await res.json();
      setResults(data.results);
      setTotalPages(data.total_pages);
      setTotalResults(data.total_results);
    } catch (err) {
      const message = err instanceof Error ? err.message : "An unexpected error occurred";
      setError(message);
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const nextPage = useCallback(() => {
    if (page < totalPages) {
      search(query, page + 1);
    }
  }, [page, totalPages, query, search]);

  const prevPage = useCallback(() => {
    if (page > 1) {
      search(query, page - 1);
    }
  }, [page, query, search]);

  return {
    results,
    loading,
    error,
    query,
    page,
    totalPages,
    totalResults,
    hasSearched,
    search,
    nextPage,
    prevPage,
  };
}
