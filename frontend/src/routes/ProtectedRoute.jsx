import { Navigate, useLocation } from "react-router-dom";
import { useAppSelector } from "@/hooks/useAppSelector";
function ProtectedRoute({ children, roles }) {
  const location = useLocation();
  const token = useAppSelector((state) => state.auth.token);
  const userRole = useAppSelector((state) => state.auth.user?.role);
  if (!token) {
    return <Navigate to="/auth/login" state={{ from: location.pathname }} replace />;
  }
  if (roles?.length && (!userRole || !roles.includes(userRole))) {
    return <Navigate to="/" replace />;
  }
  return children;
}
export {
  ProtectedRoute as default
};
