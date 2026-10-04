import { Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";
import { LoadingState } from "../../components/feedback/LoadingState";
import { AppShell } from "../../components/layout/AppShell";
import { DashboardPage } from "../../features/dashboard/DashboardPage";
import { FoodsPage } from "../../features/foods/FoodsPage";
import { LoginPage } from "../../features/auth/LoginPage";
import { OrdersPage } from "../../features/orders/OrdersPage";
import { UsersPage } from "../../features/users/UsersPage";
import { useAuth } from "../../hooks/useAuth";
import type { Role } from "../../types/api";

function RequireAuthentication() {
  const { user, isLoading } = useAuth();
  const location = useLocation();
  if (isLoading) return <LoadingState label="Checking your session" />;
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  return <Outlet />;
}

function GuestOnly() {
  const { user, isLoading } = useAuth();
  if (isLoading) return <LoadingState label="Checking your session" />;
  return user ? <Navigate to="/dashboard" replace /> : <LoginPage />;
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
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="orders" element={<OrdersPage />} />
            <Route path="foods" element={<FoodsPage />} />
            <Route element={<RequireStaffRole allowedRoles={["ADMIN"]} />}>
              <Route path="users" element={<UsersPage />} />
            </Route>
          </Route>
        </Route>
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
