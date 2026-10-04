# Food Order Platform — Frontend

Staff operations interface foundation for the Food Order Platform. The frontend consumes the separate backend API; PostgreSQL and business rules remain backend-owned.

## Stack and prerequisites

- React 19, TypeScript, Vite, and React Router
- Material UI with Emotion
- Axios, React Hook Form, and Zod
- Node.js 22.18 or newer and npm
- A running backend API for authenticated data flows

## Setup

```sh
npm ci
cp .env.example .env
npm run dev
```

The backend documentation's default API URL is `http://localhost:5000/api/v1`. On this Mac, macOS ControlCenter occupies port 5000, so the local backend runs on port 5001. This frontend's local `.env` uses `VITE_API_BASE_URL=http://localhost:5001/api/v1`; `.env` is a local-only override and must not be committed. Use the backend's configured port on other machines.

## Commands

```sh
npm run dev
npm run lint
npm run typecheck
npm run build
npm run preview
```

## Architecture

```text
src/
  app/          theme, providers, and role-aware router
  components/   shared layout, feedback, form, and status components
  features/     auth, dashboard, foods, orders, and users areas
  hooks/        auth context access
  services/     centralized Axios client and auth API service
  types/        backend API contract types
```

The API layer uses `VITE_API_BASE_URL`, stores only the bearer token in `sessionStorage`, and normalizes backend errors. Login sends credentials to `POST /auth/login`; returning sessions restore identity through `GET /auth/me`. The staff workspace exposes Dashboard, Foods, and (ADMIN only) Users. ADMIN and OPERATOR can manage foods; only ADMIN can manage staff users. Frontend route checks improve UX; backend role checks and business rules remain authoritative.

The backend contract was read from its API guide and OpenAPI specification. OpenAPI lives at `backend/docs/openapi.yaml` in the separate backend repository. The Dashboard provides role-aware shortcuts and reports that live metrics are not exposed by the API. Users supports staff listing, creation, detail, and name/role/active updates through `/users` and `/users/{id}`. Foods supports list, create, detail, update, availability changes, and soft archive through `/foods` routes. Food prices remain decimal strings in the UI and API requests. Staff Orders supports listing/filtering, details, kitchen notes, and valid status transitions using the `/orders` endpoints; totals and transition outcomes remain server-authoritative. Customer access remains API-focused.

Order money types are strings to preserve exact decimals. Shared order status helpers use only `PLACED`, `PREPARING`, `COMPLETED`, and `CANCELLED`; the backend remains the authority for transition acceptance.

## CI

GitHub Actions runs on pull requests and pushes to `main`, installing dependencies and running lint, typecheck, and build. No hosted CI result is claimed until the workflow runs in GitHub.
