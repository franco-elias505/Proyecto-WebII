import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, CheckCircle2 } from "lucide-react";
import { useResource } from "../hooks/useResource";
import { RemoteState } from "../components/RemoteState";
import { Badge, CourseCover, ProgressBar, PageHeading } from "../components/ui";

export default function MyCoursesPage() {
  const resource = useResource("/estudiante/cursos");
  const courses = resource.data || [];

  return (
    <div className="py-2">
      <PageHeading
        eyebrow="Mi aprendizaje"
        title="Mis cursos"
        description="Consulta tu avance y continúa con la siguiente lección."
        action={
          <Link to="/cursos" className="btn btn-secondary">
            Ver catálogo
            <ArrowRight size={16} />
          </Link>
        }
      />

      <RemoteState resource={resource}>
        {courses.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-sm">
            <div className="mx-auto mb-4 grid size-12 place-items-center rounded-xl bg-indigo-50 text-indigo-600">
              <BookOpen size={24} />
            </div>
            <h2 className="text-lg font-bold">
              Aún no estás inscrito en ningún curso
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Explora nuestro catálogo y empieza a aprender algo nuevo hoy.
            </p>
            <Link to="/cursos" className="btn btn-primary mt-6 inline-flex">
              Ver cursos disponibles
              <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <div className="enrolled-course-list">
            {courses.map((item) => {
              const total = item.total_lecciones || 0;
              const completed = item.lecciones_completadas || 0;
              const percent =
                total > 0 ? Math.round((completed * 100) / total) : 0;

              return (
                <div key={item.inscripcion_id} className="enrolled-course">
                  <CourseCover course={item} />
                  <div className="enrolled-course-body">
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <Badge tone="indigo">{item.categoria}</Badge>
                      {item.completado ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600">
                          <CheckCircle2 size={14} />
                          Completado
                        </span>
                      ) : (
                        <span className="text-xs text-slate-400">
                          {percent}% completado
                        </span>
                      )}
                    </div>
                    <h2 className="text-lg font-bold text-slate-900">
                      {item.titulo}
                    </h2>
                    <p className="mt-2 text-xs leading-5 text-slate-500 line-clamp-2">
                      {item.descripcion}
                    </p>
                    <p className="mt-3 text-xs text-slate-500">
                      {item.instructor_nombre}
                    </p>
                    <div className="mt-5">
                      <ProgressBar
                        value={percent}
                        label={`${completed} de ${total} lecciones`}
                        completed={percent === 100}
                      />
                    </div>
                  </div>
                  <div className="enrolled-course-action">
                    <Link
                      to={
                        item.siguiente_leccion_id
                          ? `/lecciones/${item.siguiente_leccion_id}`
                          : `/cursos/${item.curso_id}`
                      }
                      className="btn btn-primary w-full text-xs"
                    >
                      {percent === 100
                        ? "Repasar"
                        : percent === 0
                          ? "Empezar"
                          : "Continuar"}
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </RemoteState>
    </div>
  );
}
