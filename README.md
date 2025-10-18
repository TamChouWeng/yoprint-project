# YoPrint Anime Explorer

Dark-themed React + TypeScript single-page application for discovering anime via the Jikan API. Built to satisfy the YoPrint React coding project requirements with instant, debounced search, Redux-powered state management, server-side pagination, and detail views.

## Getting Started

- `npm install`
- `npm run dev`
- Open http://localhost:4000 in your browser.

The dev server is pre-configured to run on port `4000` as required. No environment variables are needed.

## Core Features

- Instant anime search with 250 ms debouncing and cancellation of in-flight API calls.
- Server-side pagination that mirrors the Jikan API response and keeps Redux in sync.
- Polished dark UI using Material UI, responsive layouts, skeleton loaders, and helpful empty/error states.
- Detail pages containing rich metadata, genres, themes, studio info, and quick links to MAL/trailers.
- Redux Toolkit architecture with typed hooks, feature slices, and reusable UI components.
- Thoughtful error handling for network/timeouts plus graceful fallbacks when data is missing.

## Project Structure

```
src/
  api/              // Jikan API helpers
  components/       // Reusable presentation components
  features/         // Redux slices (search + detail)
  hooks/            // Shared hooks (e.g., debouncing)
  pages/            // Route-level views
  store/            // Redux store + typed hooks
  theme.ts          // Dark Material UI theme definition
  App.tsx           // Routing + application shell
```

## Deployment

A production build can be generated with:

```
npm run build
```

Deploy the contents of `dist/` to your preferred static hosting service (e.g., Netlify, Vercel, Render). Remember to add the live URL to this README under the heading below once deployed.

### Live Demo

https://yoprint-tamcw.netlify.app/

## Bonus Enhancements

- Animated skeleton loaders and linear progress indicators keep the experience responsive.
- Informative empty states guide users when searching or when no results are returned.
- Layout and components are fully responsive across mobile, tablet, and desktop breakpoints.

## Testing Notes

Formal unit tests are not included in this iteration. If you extend the project, consider adding component tests (React Testing Library + Vitest) for search behavior, pagination, and detail rendering.
