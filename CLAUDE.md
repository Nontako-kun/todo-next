# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server at localhost:3000
npm run build    # Production build
npm run lint     # ESLint check
```

No test framework is configured.

## Architecture

This is a single-page Next.js 16 (App Router) TODO app. All state lives client-side — no API routes, no database.

### State Management

The entire app state flows through a single `TodoContext` (`src/context/TodoContext.tsx`):
- `useReducer` with `todoReducer` handles all mutations via `TodoAction` dispatch
- `TodoProvider` is mounted in `layout.tsx` and wraps the whole app
- On mount, state is hydrated from `localStorage` via a `HYDRATE` action
- After hydration, any change to `todos` or `categories` auto-saves to `localStorage` (key: `todo-next-v1`)
- `isHydrated` flag prevents rendering before localStorage is read (avoids hydration flicker)

Components consume state via `useTodos()` hook (`src/hooks/useTodos.ts`), which wraps `useTodoContext()` and exposes action helpers. **Always use `useTodos()` in components, not `useTodoContext()` directly.**

### Data Flow

```
localStorage ──HYDRATE──► AppState (todos, categories, filter)
                                │
                         todoReducer
                                │
                          useTodos() hook
                                │
                         Page components
```

`filter` state is never persisted — it resets on page reload.

### Filtering & Sorting (`src/lib/todo-utils.ts`)

`applyFilters(todos, filter)` is the core function. It:
1. Filters by status, priority, categoryId, and search text
2. Sorts — with a hard rule that **active tasks always sort above completed tasks** when `filter.status === 'all'`
3. Within each group, sorts by the selected `sortBy` / `sortOrder`

`getStats()` computes counts from the full (unfiltered) `todos` array.

### Layout

- Desktop: `Sidebar` (left column) + main content area
- Mobile: `MobileCategoryBar` (horizontal scroll pill bar) replaces the sidebar

### Key Conventions

- **`'use client'`** is required on any component using hooks or browser APIs. `layout.tsx` is a Server Component; `page.tsx` is a Client Component.
- **Tailwind v4** — import via `@import "tailwindcss"` in `globals.css`, not `@tailwind` directives.
- **Category colors** are constrained to `CATEGORY_COLORS` in `constants.ts`. Always use `CATEGORY_COLOR_CLASSES` to resolve Tailwind classes from a color name.
- **`setFilter` takes `Partial<FilterState>`** — pass only the keys you want to change.
- Dates are stored as `YYYY-MM-DD` strings in `dueDate`. `formatDate()` in `todo-utils.ts` formats them for display using `ja-JP` locale.
- `title.localeCompare(b.title, 'ja')` is used for Japanese-aware title sorting.
