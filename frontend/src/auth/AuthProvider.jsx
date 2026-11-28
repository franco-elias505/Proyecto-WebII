import { useEffect, useState } from "react";
import { SessionContext } from "./session-context";
import {
  getToken,
  getUser,
  setSession,
  setUser as saveUser,
  removeToken,
} from "../services/TokenService";

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(getUser);
  function logout() {
    removeToken();
    setUser(null);
  }
  useEffect(() => {
    const expire = () => setUser(null);
    const synchronize = () => setUser(getUser());
    window.addEventListener("session-expired", expire);
    window.addEventListener("storage", synchronize);
    return () => {
      window.removeEventListener("session-expired", expire);
      window.removeEventListener("storage", synchronize);
    };
  }, []);
  function login(data) {
    setSession(data);
    setUser(data.usuario);
  }
  function updateUser(profile) {
    const updated = {
      id: profile.id,
      nombre: profile.nombre,
      email: profile.email,
      rol: profile.rol,
    };
    saveUser(updated);
    setUser(updated);
  }
  return (
    <SessionContext.Provider
      value={{
        user,
        token: user ? getToken() : null,
        login,
        logout,
        updateUser,
      }}
    >
      {children}
    </SessionContext.Provider>
  );
}
