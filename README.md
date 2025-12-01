## User Management Dashboard

A senior-level React + TypeScript assignment that showcases async data flows, Redux Toolkit state management, mocked APIs, optimistic updates, custom hooks, shadcn/Radix UI components, and thoughtful UX for a user directory.

### Features
- **User list:** searchable, filterable table/cards with loading, empty, and error states plus responsive layout.
- **Details page:** dedicated route with expanded profile data, activity log tabs, skeleton placeholders, and graceful fallbacks.
- **Edit modal:** controlled dialog powered by `react-hook-form` + `zod`, optimistic PATCH flow, and rollback on failures.
- **Redux state:** `users` slice tracks collections, selections, activity, and optimistic backups; `filters` slice stores search/status/pagination. Async work relies on `createAsyncThunk`.
- **Custom hooks:** `useUsers` combines selectors, filter logic, memoized pagination, and a `useDebounce` helper for search inputs.
- **Mock APIs:** `/src/api/mockUsers.ts` simulates latency, random network failures, and stores in-memory data for list/detail/activity + PATCH endpoints.
- **UI system:** Tailwind + shadcn components (Button, Dialog, Tabs, etc.) ensure consistent styling with Radix primitives.
- **Testing:** Vitest + Testing Library cover reducer behaviors (filters reset + optimistic rollback) as smoke tests.

### Getting Started
```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:5173`.

### Useful Scripts
- `npm run dev` – start Vite with HMR.
- `npm run build` – type-check and create an optimized production build.
- `npm run preview` – serve the production build locally.
- `npm run test` / `npm run test:watch` – execute Vitest suites (configured for `jsdom` + jest-dom assertions).

### Architecture Notes
- **State shape:** `usersSlice` keeps normalized entities + async sub-states (`selected`, `activity`). Optimistic updates stash backups keyed by id. `filtersSlice` owns small UI state so that hooks/components stay tiny.
- **Hooks & selectors:** `useUsers` centralizes filtering, pagination math, and memoized data so views remain declarative.
- **Async boundaries:** Every async thunk handles rejection with friendly messages; components render `ErrorState` + retry affordances.
- **Styling:** Tailwind design tokens live in `src/index.css`, ensuring light/dark readiness. Components adopt shadcn conventions for cohesion with prior Reeco/TSG work.
- **Testing focus:** Reducer-level tests validate critical UX contracts (page reset + optimistic rollback) without heavy component rendering.

### Running the Assignment
1. `npm install`
2. `npm run dev`
3. Open the dashboard, search/filter users, drill into details, and edit profiles to observe optimistic UI + rollback when the mock API randomly fails.

