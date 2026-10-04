# Frontend AGENTS.md

## Project Overview

**Project:** Food Order Platform

**Frontend:** React + TypeScript + Vite

**UI framework:** Material UI (MUI)

**Backend:** Node.js + Express + PostgreSQL + Prisma

**Repositories:**

Backend:
https://github.com/Viveksharma1111/food-order-platform-backend

Frontend:
https://github.com/Viveksharma1111/food-order-platform-frontend

The repositories are intentionally separate.

The frontend consumes the backend API and does not own persistence or authoritative business rules.

---

## 1. Source of Truth

The backend API and its OpenAPI specification are authoritative for:

- authentication
- authorization
- user roles
- food availability
- archived foods
- order creation
- order ownership
- order totals
- order item snapshots
- order status transitions
- validation
- persistence
- API error behavior

Frontend code must consume the existing backend contract.

Frontend developers must NOT invent API endpoints, request fields, response structures, roles, statuses, or business rules.

If frontend behavior appears to conflict with backend behavior, inspect the backend OpenAPI/API documentation first.

---

## 2. Security Principles

- Backend authorization is the real security boundary.
- Frontend role checks are for UX/navigation only.
- Never rely on hidden UI elements as authorization.
- Never trust client-calculated order totals.
- Never trust client-provided order ownership.
- Never implement client-side authorization as a replacement for backend authorization.
- Never store passwords.
- Never hardcode secrets.
- Never expose API keys or private credentials.
- Never log passwords, JWTs, tokens, or sensitive authentication data.
- Do not commit `.env` files.
- Use `.env.example` for documented configuration only.
- Handle 401 and 403 responses safely.
- Expired/invalid authentication must not leave the application in an unsafe authenticated state.

---

## 3. Roles

The backend roles are:

- `ADMIN`
- `OPERATOR`
- `CUSTOMER`

For the staff/admin web interface:

### ADMIN

- manage staff users
- manage foods
- view/process orders

### OPERATOR

- manage foods
- view/process orders
- cannot access user management
- cannot change user roles

### CUSTOMER

- customer API identity
- view available foods
- place orders
- view own orders

The assessment's web UI is focused on the staff/admin operational interface.

Do not build a separate customer mobile application.

---

## 4. Important Module Rule

There MUST NOT be:

```text
src/features/admin/
```

or an equivalent standalone `admin` functional module.

Admin is a ROLE/PERMISSION SET.

Frontend functional areas should be:

- auth
- dashboard
- users
- foods
- orders
- shared UI/layout

ADMIN permissions span Users, Foods, and Orders.

---

## 5. Frontend Architecture

Preferred structure:

```text
src/
├── app/
│   ├── providers/
│   ├── router/
│   └── theme/
├── components/
│   ├── common/
│   ├── feedback/
│   ├── forms/
│   └── layout/
├── features/
│   ├── auth/
│   ├── dashboard/
│   ├── foods/
│   ├── orders/
│   └── users/
├── hooks/
├── pages/
├── services/
│   ├── api/
│   └── auth/
├── types/
├── utils/
├── App.tsx
└── main.tsx
```

This is a preferred structure, not a reason to create meaningless empty files.

Use feature-oriented organization while keeping shared UI and infrastructure separate.

---

## 6. Frontend Stack

Preferred technologies:

- React
- TypeScript
- Vite
- React Router
- Material UI
- Axios
- React Hook Form
- Zod
- `@hookform/resolvers`

Do not add Redux unless a concrete requirement demonstrates that it is necessary.

Avoid unnecessary dependencies.

Use stable versions compatible with the project Node.js environment.

---

## 7. TypeScript Rules

Use strict TypeScript.

Rules:

- Avoid `any`.
- Prefer explicit interfaces/types.
- Use `unknown` where external data is not trusted.
- Validate external/API data where appropriate.
- Do not duplicate backend business logic in TypeScript types.
- Keep API types aligned with OpenAPI/backend responses.
- Avoid unsafe type assertions.
- Keep components reasonably small.
- Extract reusable logic into hooks/services where appropriate.

---

## 8. API Integration

All backend communication must go through a centralized API/service layer.

Do not make raw Axios/fetch calls directly throughout UI components.

API base URL must come from environment configuration:

```text
VITE_API_BASE_URL
```

Do not hardcode backend URLs in components.

API layer should provide:

- authentication handling
- request configuration
- error normalization
- 401 handling
- 403 handling
- consistent response handling

Never log tokens or credentials.

The actual backend routes must be taken from:

```text
backend/docs/openapi.yaml
```

and

```text
backend/docs/api.md
```

---

## 9. Authentication

Frontend authentication must use the backend's actual authentication API.

Authentication responsibilities:

- login
- logout
- current identity
- authentication loading state
- token/session handling according to backend contract
- expired authentication handling
- unauthorized handling
- inactive account handling

Do not invent authentication endpoints.

Do not create a fake authentication layer.

Authentication logic belongs in the auth/service/provider layer, not inside individual pages.

---

## 10. Routing and Role Access

Use React Router.

Required navigation:

### ADMIN

- Dashboard
- Orders
- Foods
- Users

### OPERATOR

- Dashboard
- Orders
- Foods

Operator must not see Users navigation.

Unauthorized routes should not be accessible through normal frontend navigation.

However:

**Frontend route protection is NOT the real security boundary.**

The backend must continue to enforce authorization.

Do not duplicate or weaken backend permission rules.

---

## 11. UI / Design System

The UI must have a:

**Premium SaaS Food Delivery Operations Admin Dashboard**

visual direction.

Theme:

- light sky blue
- white
- very light blue surfaces/backgrounds
- professional dark text
- subtle borders
- subtle shadows
- modern typography
- clean spacing
- strong visual hierarchy

Use Material UI consistently.

Avoid:

- generic Bootstrap appearance
- excessive gradients
- excessive shadows
- excessive rounded cards
- overly colorful dashboards
- fake analytics
- decorative UI that reduces usability

The interface should feel like a modern professional food-delivery management platform.

---

## 12. Responsive Design

The application must work on:

- desktop
- tablet
- mobile

### Desktop

- sidebar + topbar

### Tablet

- responsive/collapsible navigation

### Mobile

- temporary drawer/navigation
- content adapts
- tables remain usable
- actions remain accessible

Do not treat responsive design as a final afterthought.

---

## 13. Required UX States

Reusable UI states must exist and be used consistently.

### Loading

Use skeletons or appropriate progress indicators.

### Empty

Provide:

- clear explanation
- useful next action where applicable

### Error

Provide:

- human-readable message
- retry action where appropriate

### Success

Use Snackbar/Alert or equivalent feedback.

### Confirmation

Destructive actions require confirmation where appropriate.

Never leave the user wondering whether an action succeeded or failed.

---

## 14. Order Experience

Orders are a major part of the assessment.

The frontend must respect the backend state machine:

```text
PLACED
→ PREPARING
→ COMPLETED
```

or:

```text
PLACED
→ CANCELLED
```

`COMPLETED` and `CANCELLED` are terminal.

Do not invent order states.

The UI should provide a professional order-tracking/progress experience.

The eventual order details experience should support a visual timeline/progress indicator showing:

- completed steps
- current step
- pending steps
- cancelled state

The frontend must never enable an invalid status transition merely because a button can be rendered.

The backend remains authoritative for transition validation.

---

## 15. Food Management

The eventual Foods interface must support the backend capabilities:

- list foods
- create food
- view food
- update food
- availability
- archive

Customer-facing availability rules come from the backend.

Do not assume an unavailable/archived food can be ordered.

Do not implement client-side price calculations as authoritative.

---

## 16. User Management

The eventual Users interface is ADMIN-only.

It must support the backend capabilities:

- list users
- create staff user
- view user
- update name
- update role
- update active state

Operator must not access user management.

The UI must reflect backend authorization behavior without pretending frontend hiding is security.

---

## 17. Order Management

The eventual Orders interface must support:

- order list
- status filtering
- order detail
- notes editing
- valid status updates
- customer information
- order items
- quantities
- snapshot prices
- totals
- order status tracking

The server remains authoritative for:

- totals
- prices
- ownership
- status transitions

---

## 18. Dashboard

Dashboard should be useful but must NOT contain fake business statistics.

If metrics are displayed, they must come from actual backend data.

Do not invent dashboard endpoints.

If the backend does not provide a dedicated dashboard endpoint, derive only what is safely available from implemented APIs or keep the dashboard focused on useful navigation/recent information.

Do not create mock production-looking numbers just to make the UI look complete.

---

## 19. Accessibility

Follow reasonable accessibility practices:

- semantic HTML
- keyboard accessibility
- visible focus states
- labels for form fields
- accessible dialogs
- accessible buttons
- sufficient text contrast
- meaningful error messages
- responsive touch targets

Use MUI accessibility capabilities where appropriate.

---

## 20. Forms and Validation

Use React Hook Form for non-trivial forms.

Use Zod for client-side validation where appropriate.

Client-side validation improves UX but does NOT replace backend validation.

Never assume successful client validation means the backend will accept the request.

Display backend validation errors clearly.

---

## 21. Error Handling

Create a consistent error-handling strategy.

Map backend/API errors to user-friendly UI messages.

Do not expose:

- stack traces
- internal database errors
- secrets
- raw authentication tokens

Use retry mechanisms where appropriate.

---

## 22. Documentation

Frontend documentation must eventually cover:

- architecture
- setup
- prerequisites
- environment variables
- development commands
- build commands
- testing
- backend integration
- authentication
- role behavior
- UI structure
- limitations
- AI assistance
- reused templates/material

The final user manual must eventually cover:

- sign-in
- food maintenance
- user management
- order processing

The assessment requires 2–3 screenshots in the user manual.

Do not create fake screenshots.

Screenshots will be captured after the real UI is complete.

---

## 23. CI

Frontend must eventually have GitHub Actions.

Expected triggers:

- `pull_request`
- push to `main`

Expected checks:

- `npm ci`
- lint
- typecheck
- tests when implemented
- build

Do not claim CI success until the hosted workflow actually passes.

---

## 24. Git Workflow

Frontend repository is separate from backend repository.

Use:

- `main`
- feature branches
- clear incremental commits
- pull-request-friendly history

Do not make giant meaningless commits.

Do not commit:

- `.env`
- secrets
- tokens
- credentials
- generated sensitive files

---

## 25. AI Assistance

AI assistance is allowed for development, but the project documentation must disclose AI assistance according to the assessment requirements.

Do not claim code was written entirely manually if AI assistance was used.

Document meaningful AI assistance in the final handover.

---

## 26. Definition of Done

Frontend is considered complete only when:

- React application runs
- authentication works against real backend
- ADMIN and OPERATOR behavior is correct
- Users works for ADMIN
- Foods works for ADMIN/OPERATOR
- Orders works for ADMIN/OPERATOR
- order tracking/progress is implemented
- responsive navigation works
- loading/empty/error/success states exist
- backend API is used rather than mock data
- no unauthorized frontend actions are presented
- backend remains the authorization boundary
- lint passes
- typecheck passes
- tests pass where implemented
- build passes
- CI passes
- documentation is complete
- user manual is complete
- required screenshots are real
- AI/template disclosure is complete

---

## 27. Important Implementation Rule

Work in controlled phases.

Do not implement the entire application in one generated pass.

Recommended sequence:

### Phase 1
Foundation, architecture, theme, API layer, auth foundation, routing, shared UI, CI.

### Phase 2
Login, authentication flow, AppShell, Dashboard foundation.

### Phase 3
Foods.

### Phase 4
Orders and order tracking/progress.

### Phase 5
Users and role-specific behavior.

### Phase 6
Responsive polish, UX states, accessibility, documentation, screenshots.

### Phase 7
Final testing, CI verification, GitHub review, assessment walkthrough.

After each phase:

- run checks
- review changes
- report issues
- wait for approval before the next phase

---

## 28. Backend Alignment

Before implementing any API integration, inspect the backend repository's current:

- `docs/openapi.yaml`
- `docs/api.md`
- `docs/architecture.md`
- `README.md`

The frontend must remain compatible with the backend repository that is currently available for local development.

Do not change frontend behavior based on assumptions when the backend documentation can answer the question.

If an endpoint or response is unclear, stop and inspect the backend contract rather than inventing one.

---

## 29. Final Instruction for AI Coding Agents

Work incrementally.

Before each phase:

1. Read this `AGENTS.md`.
2. Read the relevant backend API documentation.
3. Inspect existing frontend code.
4. Identify the smallest correct implementation.
5. Implement only the requested phase.
6. Run relevant quality checks.
7. Report changes and results.
8. Do not silently continue into later phases.

Never modify backend files from this repository.

Never commit or push unless explicitly instructed.

The goal is a production-quality, assessment-compliant, premium SaaS frontend that integrates correctly with the already-completed backend.
