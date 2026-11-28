import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Users,
  TrendingUp,
  Award,
  CheckCircle2,
  AlertTriangle,
  BarChart3,
} from "lucide-react";
import { useResource } from "../hooks/useResource";
import { RemoteState } from "../components/RemoteState";
import { Badge, EmptyState, PageHeading } from "../components/ui";

function Summary({ data }) {
  const metrics = [
    [Users, "Inscritos totales", data.inscritos, "indigo"],
    [TrendingUp, "Progreso promedio", data.progreso_promedio + "%", "indigo"],
    [
      Award,
      "Nota promedio",
      data.nota_promedio === null ? "Sin notas" : data.nota_promedio + " / 100",
      "amber",
    ],
    [CheckCircle2, "Estudiantes que completaron", data.completaron, "green"],
  ];
  return (
    <>
      <PageHeading
        eyebrow="PANEL DEL CURSO"
        title={data.curso.titulo}
        description="Inscripciones, progreso y resultados de tus estudiantes."
        action={<Badge tone="indigo">{data.curso.estado}</Badge>}
      />
      <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map(([Icon, label, value, tone]) => (
          <div
            key={label}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <Badge tone={tone}>
              <Icon size={18} />
            </Badge>
            <p className="mt-5 text-3xl font-bold tracking-tight">{value}</p>
            <p className="mt-2 text-xs text-slate-500">{label}</p>
          </div>
        ))}
      </div>
      {!data.inscritos && (
        <div className="mb-7">
          <EmptyState
            title="Aún no hay estudiantes inscritos"
            description="Cuando se inscriba el primer estudiante, podrás seguir su avance en este panel."
          />
        </div>
      )}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
        <h2 className="flex items-center gap-2 text-lg font-bold">
          <BarChart3 size={20} className="text-indigo-600" />
          Retención por lección
        </h2>
        <p className="mt-2 mb-7 text-sm leading-6 text-slate-500">
          Estudiantes que desbloquearon cada lección según su avance guardado.
          El tramo verde indica quienes la completaron.
        </p>
        {data.lecciones.length ? (
          <div className="space-y-6">
            {data.lecciones.map((lesson) => (
              <div key={lesson.id}>
                <div className="mb-2 flex flex-wrap justify-between gap-2 text-sm">
                  <span className="font-medium">
                    {lesson.orden}. {lesson.titulo}
                  </span>
                  <span className="text-xs text-slate-500">
                    {lesson.alcanzaron} habilitados · {lesson.completaron}{" "}
                    completaron
                  </span>
                </div>
                <div
                  role="img"
                  aria-label={`${lesson.titulo}: ${lesson.alcanzaron} habilitados y ${lesson.completaron} completaron, de ${data.inscritos} inscritos`}
                  className="relative h-7 overflow-hidden rounded-lg bg-slate-100"
                >
                  <div
                    className="absolute inset-y-0 left-0 rounded-lg bg-indigo-200 transition-all duration-500"
                    style={{
                      width:
                        (data.inscritos
                          ? (100 * lesson.alcanzaron) / data.inscritos
                          : 0) + "%",
                    }}
                  />
                  <div
                    className="absolute inset-y-0 left-0 rounded-lg bg-emerald-500 transition-all duration-500"
                    style={{
                      width:
                        (data.inscritos
                          ? (100 * lesson.completaron) / data.inscritos
                          : 0) + "%",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-500">
            Agrega lecciones para ver la retención del curso.
          </p>
        )}
        <div className="mt-6 flex flex-wrap gap-5 text-xs text-slate-500">
          <span className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-indigo-200" />
            Desbloqueada
          </span>
          <span className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-emerald-500" />
            Completada
          </span>
        </div>
      </section>
      {data.cuello_botella && (
        <aside className="mt-6 flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-5 text-amber-900">
          <AlertTriangle size={20} className="shrink-0" />
          <div>
            <h3 className="font-semibold">El punto que necesita tu atención</h3>
            <p className="mt-1 text-sm leading-6">
              {data.cuello_botella.estudiantes} estudiante(s) tienen habilitada
              la lección {data.cuello_botella.orden}.{" "}
              {data.cuello_botella.titulo} y{" "}
              {data.cuello_botella.siguiente
                ? `aún no avanzan a «${data.cuello_botella.siguiente}».`
                : "aún no la completaron."}
            </p>
            <p className="mt-2 text-xs">
              Es el mayor grupo detenido en una lección según el estado actual
              del curso.
            </p>
          </div>
        </aside>
      )}
      <p className="mt-6 text-xs leading-6 text-slate-400">
        La nota promedio usa la mejor nota registrada de los cuestionarios
        intentados. Los cuestionarios sin intentos no cuentan como cero. El
        avance se calcula sobre todas las lecciones actuales.
      </p>
    </>
  );
}
export default function AnalyticsPage() {
  const { id } = useParams();
  const summary = useResource("/instructor/cursos/" + id + "/resumen");
  return (
    <>
      <Link
        className="mb-7 inline-flex items-center gap-2 text-sm text-slate-500"
        to="/instructor/cursos"
      >
        <ArrowLeft size={16} />
        Volver a mis cursos
      </Link>
      <RemoteState resource={summary}>
        {summary.data && <Summary data={summary.data} />}
      </RemoteState>
    </>
  );
}
