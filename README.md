# Shorty — URL Shortener Frontend

A minimal React frontend for a URL shortener service. Paste a long URL, hit **Shorten**, and get a short link back.

## What it does

- Accepts a URL as input and sends it to a backend API at `POST /api/shorten`
- Displays the returned short URL as a clickable link
- Shows a user-friendly error message if the request fails

## Tech stack

- **React 19** with TypeScript
- **Vite** for dev server and bundling
- Fetch logic isolated in a custom hook (`useUrlShortener`)

## Prerequisites

- Node.js 18+
- A running backend that exposes `POST /api/shorten`

The backend should accept:

```json
{ "url": "https://example.com/very/long/url" }
```

And respond with:

```json
{ "short_url": "https://your.domain/abc123" }
```

## Setup

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev
```

The app runs at `http://localhost:5173` by default.

### Connecting to the backend

In development, proxy API requests to your backend by updating `vite.config.ts`:

```ts
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://localhost:8080',
    },
  },
})
```

## Build for production

```bash
npm run build
```

Output is written to `dist/`. Serve it with any static file host and make sure `/api/*` requests are routed to your backend.

## Project structure

```
src/
  App.tsx              # Root component — layout and form UI
  App.css              # Component styles
  useUrlShortener.ts   # Fetch logic and state (url, loading, error)
  index.css            # Global styles and CSS variables
```
