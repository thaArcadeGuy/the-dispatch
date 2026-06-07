# The Dispatch — Vue 3 Blog App

A blog application built with **Vue 3**, **TypeScript**, and **Vue Router**, fetching posts from [api.oluwasetemi.dev](https://api.oluwasetemi.dev/).

## Features

- **Home Page** — lists all blog posts with title and excerpt
- **Detail Page** — full post content, navigated via slug or ID
- **Vue Router** — hash-history, `<RouterLink>`, programmatic `router.back()`
- **Lazy Loading** — all route views are dynamically imported (`() => import(...)`)
- **Suspense** — wraps the router view; shows a spinner while chunks load
- **Error Boundary** — catches router/chunk-load errors globally in `App.vue`
- **404 Page** — catch-all `/:pathMatch(.*)*` route with a styled fallback
- **Skeleton loaders** — per-view loading skeletons while data fetches
- **Composables** — `usePosts` / `usePost` encapsulate all fetch logic

## Project Structure

```
src/
├── composables/
│   └── usePosts.ts        # fetch logic for list + detail
├── components/
│   └── PostCard.vue       # individual post card
├── router/
│   └── index.ts           # routes with lazy loading + scroll behaviour
├── styles/
│   └── main.css           # global reset + CSS variables + transitions
├── types/
│   └── post.ts            # Post, PostsResponse, ApiError interfaces
├── views/
│   ├── HomeView.vue        # post list
│   ├── PostDetailView.vue  # single post
│   └── NotFoundView.vue    # 404
├── App.vue                # shell: header, Suspense, ErrorBoundary, footer
└── main.ts
```

## Setup

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build
npm run type-check # TypeScript validation only
```

## API

All data comes from `https://api.oluwasetemi.dev/posts`.

| Endpoint              | Usage            |
|-----------------------|------------------|
| `GET /posts`          | Home page list   |
| `GET /posts/:idOrSlug`| Detail page      |
