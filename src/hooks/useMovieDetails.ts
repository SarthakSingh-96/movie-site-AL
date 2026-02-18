"use client";

import { useState, useCallback } from "react";
import { MovieDetails } from "@/types/movie";

export function useMovieDetails() {
  const [details, setDetails] = useState<MovieDetails | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchDetails = useCallback(async (movieId: number) => {
    setLoading(true);
    setError(null);
    setDetails(null);

    try {
      const res = await fetch(`/api/movies/${movieId}`);

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || `Failed to load details (${res.status})`);
      }

      const data: MovieDetails = await res.json();
      setDetails(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : "An unexpected error occurred";
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const clearDetails = useCallback(() => {
    setDetails(null);
    setError(null);
  }, []);

  return { details, loading, error, fetchDetails, clearDetails };
}
