import { useEffect, useState } from "react";
import {
  GraduationCap,
  ChevronDown,
  LogOut,
  UserRound,
  LayoutDashboard,
  Menu,
  X,
} from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { Avatar } from "../components/ui";
import { getMenuItems } from "../config/menuItems";

export default function Navbar() {
  const { user, logoutClick } = useAuth();
  const [menu, setMenu] = useState(false);
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    if (!menu && !mobile) return;
    function closeOnEscape(event) {
      if (event.key === "Escape") {
        setMenu(false);
        setMobile(false);
      }
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menu, mobile]);
  return (
    <header className="app-header nav">
      <div className="app-container wrap flex min-h-20 flex-wrap items-center gap-7">
        <a href="#top" className="skip-link">
          Saltar al contenido
        </a>
        <Link
          to="/"
          className="brand"
          onClick={() => {
            setMenu(false);
            setMobile(false);
          }}
        >
          <span>
            <GraduationCap size={23} strokeWidth={1.8} />
          </span>
          Mini<span className="font-normal text-slate-400">Aula</span>
        </Link>
        <nav
          aria-label="Navegación principal"
          className={"nav-links " + (mobile ? "nav-open" : "")}
        >
          {getMenuItems(user?.rol).map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => {
                setMobile(false);
                setMenu(false);
              }}
            >
              {item.label}
            </NavLink>
          ))}
          {!user && (
            <NavLink
              to="/login"
              className="mobile-auth-link"
              onClick={() => setMobile(false)}
            >
              Iniciar sesión
            </NavLink>
          )}
        </nav>
        <div className="ml-auto flex items-center gap-4">
          {user ? (
            <div className="relative">
              <button
                className="avatar-menu-trigger"
                aria-expanded={menu}
                aria-label="Menú de usuario"
                onClick={() => setMenu(!menu)}
              >
                <Avatar name={user.nombre} />
                <span className="hidden text-left text-sm lg:block">
                  <strong className="block text-xs font-semibold text-slate-800">
                    {user.nombre}
                  </strong>
                  <span className="text-[11px] capitalize text-slate-500">
                    {user.rol}
                  </span>
                </span>
                <ChevronDown size={14} className="text-slate-400" />
              </button>
              {menu && (
                <>
                  <button
                    className="fixed inset-0 z-30 cursor-default"
                    aria-label="Cerrar menú de usuario"
                    onClick={() => setMenu(false)}
                  />
                  <div className="avatar-menu">
                    <div className="border-b border-slate-100 px-3 py-3">
                      <strong className="block text-sm">{user.nombre}</strong>
                      <span className="text-xs text-slate-500">
                        {user.email}
                      </span>
                    </div>
                    <Link
                      to={
                        user.rol === "instructor"
                          ? "/instructor/cursos"
                          : "/mis-cursos"
                      }
                      onClick={() => setMenu(false)}
                    >
                      <LayoutDashboard size={16} />
                      Mi espacio
                    </Link>
                    <Link to="/perfil" onClick={() => setMenu(false)}>
                      <UserRound size={16} />
                      Mi perfil
                    </Link>
                    <button
                      onClick={() => {
                        setMenu(false);
                        logoutClick();
                      }}
                    >
                      <LogOut size={16} />
                      Cerrar sesión
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="flex gap-3">
              <Link
                className="hidden self-center text-sm font-medium text-slate-600 sm:flex min-h-11 items-center"
                to="/login"
              >
                Iniciar sesión
              </Link>
              <Link className="btn btn-primary" to="/register">
                Crear cuenta
              </Link>
            </div>
          )}
          <button
            className="icon-button md:hidden"
            aria-label={mobile ? "Cerrar navegación" : "Abrir navegación"}
            aria-expanded={mobile}
            onClick={() => setMobile(!mobile)}
          >
            {mobile ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}
