import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { getHomePath } from "../routes/paths";
export default function HomePage() {
  const { user } = useAuth();
  return <Navigate to={getHomePath(user?.rol)} replace />;
}
