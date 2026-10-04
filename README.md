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

The backend documentation uses `http://localhost:5000/api/v1` as its local API URL; `.env.example` is set to that actual default. The original frontend setup note suggested port 3000, so change `VITE_API_BASE_URL` in `.env` if the backend is configured to use another port. Do not commit `.env`.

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

The API layer uses `VITE_API_BASE_URL`, stores only the bearer token in `sessionStorage`, and normalizes backend errors. Current identity is restored through `GET /auth/me`; credentials are sent to `POST /auth/login`. Backend role checks and data rules remain authoritative.

The backend contract was read from its API guide and OpenAPI specification. OpenAPI lives at `backend/docs/openapi.yaml` in the separate backend repository. Staff roles are `ADMIN` and `OPERATOR`; the UI exposes Users only to ADMIN. Customer access remains API-focused. The dashboard and feature routes are foundation placeholders and contain no fabricated operational statistics. Full login and CRUD flows are deferred to their approved phases.

Order money types are strings to preserve exact decimals. Shared order status helpers use only `PLACED`, `PREPARING`, `COMPLETED`, and `CANCELLED`; the backend remains the authority for transition acceptance.

## CI

GitHub Actions runs on pull requests and pushes to `main`, installing dependencies and running lint, typecheck, and build. No hosted CI result is claimed until the workflow runs in GitHub.
