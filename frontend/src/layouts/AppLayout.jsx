import { BookOpen } from "lucide-react";
import { Link, Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function AppLayout() {
  const { pathname } = useLocation();
  return (
    <div className="app-shell">
      <Navbar />
      <main
        key={pathname}
        id="top"
        tabIndex={-1}
        className={
          "app-container app-main " +
          (pathname === "/cursos" ? "catalog-main" : "")
        }
      >
        <Outlet />
      </main>
      <footer className="app-container app-footer">
        <Link
          className="flex items-center gap-2 font-semibold text-slate-500"
          to="/cursos"
        >
          <BookOpen size={16} />
          MiniAula
        </Link>
        <span>Cursos cortos. Contenido, práctica y progreso.</span>
        <span className="text-xs">MiniAula · Ingeniería Web II</span>
      </footer>
    </div>
  );
}
