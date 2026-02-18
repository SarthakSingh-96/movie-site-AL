import { NextRequest, NextResponse } from "next/server";

const TMDB_BASE = "https://api.themoviedb.org/3";
const API_KEY = process.env.TMDB_API_KEY;

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  if (!id || isNaN(Number(id))) {
    return NextResponse.json(
      { error: "Valid movie ID is required" },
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
      `${TMDB_BASE}/movie/${id}?api_key=${API_KEY}`,
      { next: { revalidate: 3600 } }
    );

    if (!res.ok) {
      if (res.status === 404) {
        return NextResponse.json(
          { error: "Movie not found" },
          { status: 404 }
        );
      }
      const errBody = await res.text();
      console.error("TMDB detail error:", res.status, errBody);
      return NextResponse.json(
        { error: "Failed to fetch movie details from TMDB" },
        { status: res.status }
      );
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Detail proxy error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred while fetching details" },
      { status: 500 }
    );
  }
}
