"use client";

import { useState, useEffect } from "react";
import { Movie, SearchResponse } from "@/types/movie";

export function useTrendingMovies() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchTrending() {
      try {
        const res = await fetch("/api/movies/trending");

        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          throw new Error(errData.error || `Failed to fetch trending (${res.status})`);
        }

        const data: SearchResponse = await res.json();
        if (!cancelled) {
          setMovies(data.results);
        }
      } catch (err) {
        if (!cancelled) {
          const message = err instanceof Error ? err.message : "Failed to load trending movies";
          setError(message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchTrending();

    return () => {
      cancelled = true;
    };
  }, []);

  return { movies, loading, error };
}
