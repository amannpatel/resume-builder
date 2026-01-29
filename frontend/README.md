# Resume Architect Frontend

A React + Vite + Tailwind interface for the Resume Builder backend. Users can craft a resume, generate a PDF through the API, and retrieve historical download links.

## Getting Started

1. Install dependencies

```bash
npm install
```

2. Run the dev server

```bash
npm run dev
```

3. Set the API base URL if needed via `.env`:

```
VITE_API_BASE_URL=http://localhost:4000/api
```

## Features

- Futuristic single-page layout with live resume preview
- Dynamic form sections for education and work experience
- Toast feedback when resume generation succeeds or fails
- History list for quick download-link retrieval

## Folder Structure

```
src/
  components/     # UI building blocks
  lib/            # API helpers
  types/          # Shared TypeScript types
```
