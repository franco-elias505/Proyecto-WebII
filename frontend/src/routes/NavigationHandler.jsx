import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { setNavigation } from "../config/navigationRef";

export default function NavigationHandler() {
  const navigate = useNavigate();
  useEffect(() => setNavigation(navigate), [navigate]);
  return null;
}
