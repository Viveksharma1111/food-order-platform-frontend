import { lazy, Suspense } from "react";
import { Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";
import { LoadingState } from "../../components/feedback/LoadingState";
import { AppShell } from "../../components/layout/AppShell";
import { OrdersPage } from "../../features/orders/OrdersPage";
import { useAuth } from "../../hooks/useAuth";
import type { Role } from "../../types/api";

const LoginPage = lazy(() => import("../../features/auth/LoginPage").then((module) => ({ default: module.LoginPage })));
const DashboardPage = lazy(() => import("../../features/dashboard/DashboardPage").then((module) => ({ default: module.DashboardPage })));
const FoodsPage = lazy(() => import("../../features/foods/FoodsPage").then((module) => ({ default: module.FoodsPage })));
const UsersPage = lazy(() => import("../../features/users/UsersPage").then((module) => ({ default: module.UsersPage })));

function RequireAuthentication() {
  const { user, isLoading } = useAuth();
  const location = useLocation();
  if (isLoading) return <LoadingState label="Checking your session" />;
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  return <Outlet />;
}

function GuestOnly() {
  const location = useLocation();
  const { user, isLoading } = useAuth();
  if (isLoading) return <LoadingState label="Checking your session" />;
  const state = location.state;
  const from = typeof state === "object" && state !== null && "from" in state && typeof state.from === "string" ? state.from : undefined;
  return user ? <Navigate to={from?.startsWith("/") ? from : "/dashboard"} replace /> : <Suspense fallback={<LoadingState label="Loading sign in" />}><LoginPage /></Suspense>;
}

function RequireStaffRole({ allowedRoles }: { allowedRoles: readonly Role[] }) {
  const { user } = useAuth();
  if (!user || !allowedRoles.includes(user.role)) return <Navigate to="/forbidden" replace />;
  return <Outlet />;
}

function ForbiddenPage() {
  return <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 24 }}><p role="alert">You do not have access to the staff workspace.</p></main>;
}

function NotFoundPage() {
  return <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 24 }}><p role="alert">This page could not be found.</p></main>;
}

export function AppRouter() {
  return (
    <Routes>
      <Route path="/login" element={<GuestOnly />} />
      <Route path="/forbidden" element={<RequireAuthentication />}>
        <Route index element={<ForbiddenPage />} />
      </Route>
      <Route element={<RequireAuthentication />}>
        <Route element={<RequireStaffRole allowedRoles={["ADMIN", "OPERATOR"]} />}>
          <Route element={<AppShell />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Suspense fallback={<LoadingState label="Loading dashboard" />}><DashboardPage /></Suspense>} />
            <Route path="orders" element={<OrdersPage />} />
            <Route path="foods" element={<Suspense fallback={<LoadingState label="Loading foods" />}><FoodsPage /></Suspense>} />
            <Route element={<RequireStaffRole allowedRoles={["ADMIN"]} />}>
              <Route path="users" element={<Suspense fallback={<LoadingState label="Loading users" />}><UsersPage /></Suspense>} />
            </Route>
          </Route>
        </Route>
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
