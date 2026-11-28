import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { getReturnPath } from "./paths";

export default function GuestRoute() {
  const { user } = useAuth();
  const location = useLocation();
  return user ? (
    <Navigate to={getReturnPath(location.state?.from, user.rol)} replace />
  ) : (
    <Outlet />
  );
}
