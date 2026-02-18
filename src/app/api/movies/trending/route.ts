import { NextResponse } from "next/server";

const TMDB_BASE = "https://api.themoviedb.org/3";
const API_KEY = process.env.TMDB_API_KEY;

export async function GET() {
  if (!API_KEY) {
    return NextResponse.json(
      { error: "TMDB API key is not configured on the server" },
      { status: 500 }
    );
  }

  try {
    const res = await fetch(
      `${TMDB_BASE}/trending/movie/week?api_key=${API_KEY}`,
      { next: { revalidate: 3600 } }
    );

    if (!res.ok) {
      const errBody = await res.text();
      console.error("TMDB trending error:", res.status, errBody);
      return NextResponse.json(
        { error: "Failed to fetch trending movies from TMDB" },
        { status: res.status }
      );
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Trending proxy error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred while fetching trending movies" },
      { status: 500 }
    );
  }
}
