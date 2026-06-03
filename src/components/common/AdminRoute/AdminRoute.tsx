import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { ProtectedRoute } from "../ProtectedRoute/protected-route";
import { useRole } from "../../../hooks/useRole";

interface Props {
  children: ReactNode;
}

const AdminRouteInner = ({ children }: Props) => {
  const { isAdmin } = useRole();
  if (!isAdmin) return <Navigate to="/" replace />;
  return <>{children}</>;
};

const AdminRoute = ({ children }: Props) => (
  <ProtectedRoute>
    <AdminRouteInner>{children}</AdminRouteInner>
  </ProtectedRoute>
);

export default AdminRoute;
