import { NextRequest, NextResponse } from "next/server";

const TMDB_BASE = "https://api.themoviedb.org/3";
const API_KEY = process.env.TMDB_API_KEY;

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("query");
  const page = searchParams.get("page") || "1";

  if (!query || query.trim().length === 0) {
    return NextResponse.json(
      { error: "Query parameter is required" },
      { status: 400 }
    );
  }

  if (!API_KEY) {
    return NextResponse.json(
      { error: "TMDB API key is not configured on the server" },
      { status: 500 }
    );
  }

  try {
    const res = await fetch(
      `${TMDB_BASE}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&page=${page}&include_adult=false`,
      { next: { revalidate: 300 } }
    );

    if (!res.ok) {
      const errBody = await res.text();
      console.error("TMDB search error:", res.status, errBody);
      return NextResponse.json(
        { error: "Failed to fetch movies from TMDB" },
        { status: res.status }
      );
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Search proxy error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred while searching" },
      { status: 500 }
    );
  }
}
