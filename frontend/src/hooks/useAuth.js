import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { SessionContext } from "../auth/session-context";
export function useAuth() {
  const session = useContext(SessionContext);
  const navigate = useNavigate();
  function logoutClick() {
    session.logout();
    navigate("/login", { replace: true });
  }
  return {
    ...session,
    isLoggedIn: Boolean(session.user && session.token),
    logoutClick,
  };
}
