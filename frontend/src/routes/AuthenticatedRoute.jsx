import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { getHomePath } from "./paths";

export default function AuthenticatedRoute({ role, children }) {
  const { user } = useAuth();
  const { pathname, search, hash } = useLocation();
  if (!user)
    return (
      <Navigate
        to="/login"
        state={{ from: pathname + search + hash }}
        replace
      />
    );
  if (role && user.rol !== role)
    return <Navigate to={getHomePath(user.rol)} replace />;
  return children ?? <Outlet />;
}
