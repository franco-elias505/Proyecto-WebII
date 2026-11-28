import { Link } from "react-router-dom";
import { ArrowLeft, Compass } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { getHomePath } from "../routes/paths";

export default function NotFoundPage() {
  const { user } = useAuth();
  return (
    <section className="mx-auto max-w-lg py-16 text-center">
      <Compass size={44} className="mx-auto mb-6 text-indigo-500" />
      <p className="eyebrow justify-center">PÁGINA NO ENCONTRADA</p>
      <h1 className="page-title">Página no encontrada</h1>
      <p className="mt-4 mb-7 text-slate-500">
        La dirección no corresponde a una página de MiniAula.
      </p>
      <Link className="btn btn-primary" to={getHomePath(user?.rol)}>
        <ArrowLeft size={16} />
        Volver al inicio
      </Link>
    </section>
  );
}
