# Food Order Platform — Frontend

Staff operations interface for the Food Order Platform. The frontend consumes the separate backend API; PostgreSQL, authentication enforcement, order business rules, and server-side validation remain backend-owned.

## Stack and prerequisites

- React 19
- TypeScript
- Vite
- React Router
- Material UI with Emotion
- Axios
- React Hook Form
- Zod
- Node.js 22.18 or newer
- npm
- A running Food Order Platform backend API

## Repositories

Frontend:

`https://github.com/Viveksharma1111/food-order-platform-frontend`

Backend:

`https://github.com/Viveksharma1111/food-order-platform-backend`

The frontend and backend are maintained as separate Git repositories.

## Setup

Install dependencies:

```sh
npm ci
```

Create the local environment file:

```sh
cp .env.example .env
```

Set the backend API URL in `.env`:

```env
VITE_API_BASE_URL=http://localhost:5000/api/v1
```

On the author's Mac, macOS ControlCenter occupies port 5000, so the local backend is configured to run on port 5001:

```env
VITE_API_BASE_URL=http://localhost:5001/api/v1
```

The `.env` file is local-only and must not be committed. Only `.env.example` is tracked.

Start the frontend:

```sh
npm run dev
```

A running backend API is required for authenticated data flows.

## Commands

```sh
npm run dev
npm run lint
npm run typecheck
npm run build
npm run preview
```

## Implemented features

### Authentication

- Staff login using the backend authentication API.
- Session restoration using the authenticated current-user endpoint.
- Bearer-token authentication.
- Logout and session clearing.
- Protected application routes.
- Role-aware navigation.
- Backend remains authoritative for authentication and authorization.

### Administrator

The `ADMIN` role can:

- Sign in.
- Access the staff dashboard.
- View and manage staff users.
- Create staff users.
- View user details.
- Update user name, role, and active status.
- Manage foods.
- Create foods.
- View food details.
- Update foods.
- Change food availability.
- Archive foods.
- View and process orders.
- View order details.
- Edit order notes.
- Update valid order statuses.

### Operator

The `OPERATOR` role can:

- Sign in.
- Access the staff dashboard.
- Manage foods.
- View and process orders.
- View order details.
- Edit order notes.
- Update valid order statuses.

Operators cannot access user management or change staff roles.

### Customer API

Customer functionality is API-focused rather than a separate customer-facing staff UI.

Customers can:

- Sign in through the backend authentication API.
- View available foods.
- Create orders.
- View their own orders.
- View individual orders they own.

Customer ownership is enforced by the backend. A customer cannot access another customer's private order.

## Order workflow

The supported order status flow is:

```text
PLACED
   ├──> PREPARING
   │       └──> COMPLETED
   │
   └──> CANCELLED
```

`COMPLETED` and `CANCELLED` are terminal states.

The frontend only presents valid staff actions for the current order state. The backend remains authoritative and validates every transition.

## Order management

Staff Orders supports:

- Order listing.
- Status filtering.
- Order detail view.
- Customer information.
- Order item snapshots.
- Quantity and line totals.
- Server-calculated order total.
- Order notes editing.
- Order progress/timeline display.
- Valid status transitions.
- Cancellation confirmation.
- Loading, empty, error, and success states.
- Responsive desktop and mobile layouts.

Money values are handled as decimal strings so that the frontend does not introduce unsafe floating-point calculations. Order totals are displayed from the server response.

## Food management

Staff users can manage food records through the backend API.

Supported operations include:

- List foods.
- Create food.
- View food details.
- Update food.
- Change availability.
- Soft archive foods.

The customer API exposes only foods that are available and not archived.

Food prices remain decimal strings in frontend/API contracts.

## User management

User management is restricted to administrators.

Administrators can:

- List staff users.
- Create staff users.
- View user details.
- Update user name.
- Update user role.
- Activate or deactivate staff users.

The frontend does not rely only on hidden navigation for security. Backend role enforcement remains authoritative.

## Architecture

```text
src/
  app/
    providers/
    router/
    theme/
  components/
    common/
    feedback/
    forms/
    layout/
  features/
    auth/
    dashboard/
    foods/
    orders/
    users/
  hooks/
  pages/
  services/
    api/
    auth/
    foods/
    orders/
    users/
  types/
  utils/
  App.tsx
  main.tsx
```

The frontend uses a centralized Axios API client and the `VITE_API_BASE_URL` environment variable.

Authentication stores only the bearer token in `sessionStorage`. The authenticated user is restored through the backend current-user endpoint.

Feature-specific API services and Zod schemas keep API communication and response validation separate from presentation components.

## Backend API contract

The backend API is the source of truth for:

- Authentication.
- Authorization.
- User roles.
- Food availability.
- Food archival.
- Order ownership.
- Order totals.
- Order status transitions.
- Business validation.

The backend OpenAPI specification is available in the backend repository at:

```text
backend/docs/openapi.yaml
```

Implemented frontend integrations include:

```text
POST /auth/login
GET  /auth/me

GET   /users
POST  /users
GET   /users/{id}
PATCH /users/{id}

GET   /foods
POST  /foods
GET   /foods/{id}
PATCH /foods/{id}
GET   /foods/available

GET   /orders
GET   /orders/{id}
PATCH /orders/{id}/notes
PATCH /orders/{id}/status
```

Customer order creation and customer order retrieval remain API-focused and are tested against the backend API.

## Test accounts

These accounts are for local development/testing only.

| Role | Email | Password |
|---|---|---|
| Administrator | `admin@example.com` | `LocalOnly@123!` |
| Operator | `operator@example.com` | `LocalOnly@123!` |
| Customer | `asha@example.com` | `LocalOnly@123!` |
| Customer | `ravi@example.com` | `LocalOnly@123!` |

Do not use these credentials in production.

## Local verification

The frontend has been verified locally with:

```sh
npm run lint
npm run typecheck
npm run build
```

All three checks pass.

The customer API flow has also been manually verified against the local backend, including customer authentication and customer order operations.

Staff UI verification includes:

- Administrator login.
- Operator login.
- Administrator user management.
- Operator user-management restriction.
- Food creation and editing.
- Food availability and archive behavior.
- Staff order listing and filtering.
- Order details.
- Order notes.
- Valid order status transitions.
- Terminal order states.

## CI

GitHub Actions runs on:

- Pull requests.
- Pushes to `main`.

The frontend CI workflow:

1. Checks out the repository.
2. Uses Node.js 22.18.
3. Installs dependencies with `npm ci`.
4. Runs ESLint.
5. Runs TypeScript type checking.
6. Runs the production build.

Workflow file:

```text
.github/workflows/ci.yml
```

Hosted CI results should be considered verified after the workflow has successfully completed in GitHub.

## Security and environment configuration

- `.env` files containing local configuration are ignored by Git.
- `.env.example` contains only non-secret configuration examples.
- Authentication uses bearer tokens.
- Frontend route protection improves user experience.
- Backend authorization remains authoritative.
- Customer order access is ownership-controlled by the backend.
- Server-side totals and order transitions are never trusted from client-supplied values.

## Responsive design

The staff interface is designed for:

- Desktop.
- Tablet.
- Mobile.

The UI includes responsive navigation, forms, tables/cards, dialogs, loading states, empty states, errors, and success feedback.

## AI assistance

AI-assisted development tools were used during implementation for code generation, architecture guidance, API integration assistance, documentation drafting, and development workflow support.

The generated implementation was reviewed, tested, and manually verified against the backend API and the assessment requirements. Backend business rules and authorization remain implemented and enforced by the backend.

## Limitations / out of scope

The following items are intentionally outside the scope of this frontend implementation:

- Mobile application.
- Payment integration.
- Real-time/WebSocket order updates.
- Production deployment.
- Customer-facing staff UI.

Customer ordering functionality is provided through the backend customer API as required by the assessment.

## Handover

To run the complete platform locally:

1. Clone the backend repository.
2. Configure the backend `.env`.
3. Start PostgreSQL.
4. Run backend migrations and seed data as documented in the backend repository.
5. Start the backend API.
6. Clone this frontend repository.
7. Configure `VITE_API_BASE_URL`.
8. Run `npm ci`.
9. Run `npm run dev`.
10. Sign in using one of the local test accounts above.