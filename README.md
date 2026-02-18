# 🎬 Movie Explorer

A Movie Explorer web app built with **Next.js 16**, **TypeScript**, and **Tailwind CSS**. Users can search for movies, view detailed information, and save favorites with personal ratings and notes.

## Features

- **Search** – Search movies by title via TMDB API. Results show poster, title, release year, and a short description.
- **Details Modal** – Click any movie to view full details: poster, overview, year, runtime, genres, and TMDB rating.
- **Favorites** – Add/remove movies to a favorites list. Each favorite supports a personal 1–5 star rating and an optional note.
- **Persistence** – Favorites are saved to `localStorage` and survive page refresh.
- **API Proxy** – All TMDB API calls go through Next.js API routes (`/api/movies/search` and `/api/movies/[id]`), keeping the API key server-side.
- **Error Handling** – Graceful handling of no results, network errors, missing API keys, and invalid inputs.

## Setup & Run

### Prerequisites

- Node.js 18+
- npm
- A free [TMDB API key](https://www.themoviedb.org/settings/api)

### Installation

```bash
# Clone the repo
git clone <repo-url>
cd movie-explorer

# Install dependencies
npm install

# Configure your TMDB API key
# Edit .env.local and replace YOUR_TMDB_API_KEY_HERE with your actual key
```

### Environment Variables

Create a `.env.local` file in the project root:

```
TMDB_API_KEY=your_actual_tmdb_api_key
```

### Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Hosted App

<!-- Replace with your deployed URL -->
> **Link:** _[To be added after deployment]_

## Technical Decisions & Tradeoffs

### API Proxy

All external API calls are routed through Next.js API routes (`/api/movies/search` and `/api/movies/[id]`). This keeps the TMDB API key on the server and avoids exposing it to the browser. The routes also add basic caching headers via Next.js `revalidate`.

### State Management

- **React Context** (`FavoritesProvider`) manages the favorites list globally. For a small app like this, Context is simpler and lighter than Redux or Zustand.
- **Custom hooks** (`useMovieSearch`, `useMovieDetails`, `useFavorites`) encapsulate data-fetching and state logic, keeping components clean.

### Persistence

- **LocalStorage** was chosen for baseline persistence — it's zero-setup, works offline, and is perfectly adequate for a client-side favorites list.
- No server-side DB was added to keep the scope tight for a 3-hour build. The architecture (Context + hooks) makes it easy to swap in API-backed persistence later.

### Styling

Tailwind CSS utility classes for rapid, consistent styling without a component library. Dark theme by default for a cinematic feel.

### Image Handling

Using Next.js `<Image>` with `unoptimized` for TMDB poster URLs. This avoids potential issues with Next.js image optimization quotas on free hosting tiers while still providing lazy loading and proper sizing.

## Known Limitations & Future Improvements

- **No server-side persistence** – Favorites are only in localStorage. A future improvement would add API routes backed by a database (e.g., SQLite, Prisma + PostgreSQL).
- **No authentication** – All favorites are anonymous and local. Adding auth (NextAuth) would enable cross-device sync.
- **No infinite scroll** – Uses pagination instead. Infinite scroll with `IntersectionObserver` would improve the browsing UX.
- **No debounced search-as-you-type** – Search requires pressing the button/Enter. Adding debounce with live results would be smoother.
- **Limited test coverage** – No unit/integration tests were written. Would add Jest + React Testing Library for hooks and components.
- **No skeleton loaders** – Simple spinner is used. Skeleton UI would feel more polished during loading.
- **Accessibility** – Basic keyboard support (Escape to close modal) is there, but full ARIA attributes and focus management could be improved.

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── movies/
│   │       ├── search/route.ts    # Search proxy endpoint
│   │       └── [id]/route.ts      # Movie detail proxy endpoint
│   ├── globals.css
│   ├── layout.tsx                 # Root layout with FavoritesProvider
│   └── page.tsx                   # Main page (search + favorites tabs)
├── components/
│   ├── SearchBar.tsx
│   ├── MovieCard.tsx
│   ├── MovieGrid.tsx
│   ├── MovieDetailModal.tsx
│   ├── FavoriteCard.tsx
│   ├── FavoritesPanel.tsx
│   ├── Pagination.tsx
│   └── StarRating.tsx
├── hooks/
│   ├── useFavorites.tsx           # Favorites context + hook
│   ├── useMovieSearch.ts          # Search state + data fetching
│   └── useMovieDetails.ts         # Movie detail fetching
├── lib/
│   └── utils.ts                   # Helpers (image URLs, formatting)
└── types/
    └── movie.ts                   # TypeScript interfaces
```
