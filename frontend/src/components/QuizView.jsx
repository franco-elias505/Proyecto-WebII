import { useState } from "react";
import {
  Award,
  CheckCircle2,
  FileQuestion,
  RotateCcw,
  Send,
  XCircle,
} from "lucide-react";
import { submitQuiz } from "../services/QuizService";
import { useResource } from "../hooks/useResource";
import { Badge } from "./ui";
import { RemoteState, ErrorNotice } from "./RemoteState";

function QuizForm({ lesson, data, reload, onCompleted }) {
  const [answers, setAnswers] = useState({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);
  const [retrying, setRetrying] = useState(false);
  const progress = data.progreso;
  const exhausted = progress.intentos_restantes === 0;
  const showResult = result && !retrying;
  const disabled = busy || exhausted || showResult;
  async function submit(event) {
    event.preventDefault();
    if (data.preguntas.some((q) => answers[q.id] === undefined)) {
      setError("Responde todas las preguntas antes de enviar.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const response = await submitQuiz(
        lesson.id,
        data.preguntas.map((q) => ({
          pregunta_id: q.id,
          opcion_seleccionada: answers[q.id],
        })),
      );
      setResult(response);
      setRetrying(false);
      reload();
      onCompleted?.();
    } catch (error) {
      setError(error);
      reload();
    } finally {
      setBusy(false);
    }
  }
  function retry() {
    setAnswers({});
    setRetrying(true);
    setError(null);
  }
  const grade = showResult ? result.nota : progress.mejor_nota;
  const passed = showResult ? result.aprobado : progress.aprobada;
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-indigo-100 bg-indigo-50/50 p-4">
        <div>
          <h3 className="flex items-center gap-2 font-bold">
            <FileQuestion size={18} />
            Pon a prueba lo aprendido
          </h3>
          <p className="mt-2 text-xs text-slate-500">
            Nota mínima: {data.leccion.nota_minima}/100 · Máximo 3 intentos
          </p>
        </div>
        <Badge tone={exhausted ? "amber" : "indigo"}>
          {exhausted
            ? "3 de 3 intentos utilizados"
            : `Intento ${Math.min(3, progress.intentos + 1)} de 3`}
        </Badge>
      </div>
      <ErrorNotice error={error} />
      {grade !== null && (
        <section
          aria-live="polite"
          className={
            "rounded-2xl border p-5 " +
            (passed
              ? "border-emerald-200 bg-emerald-50 text-emerald-900"
              : "border-rose-200 bg-rose-50 text-rose-900")
          }
        >
          <div className="flex items-start gap-4">
            {passed ? (
              <CheckCircle2 size={28} className="shrink-0" />
            ) : (
              <XCircle size={28} className="shrink-0" />
            )}
            <div>
              <p className="text-xs font-semibold">
                {showResult
                  ? "RESULTADO DEL INTENTO"
                  : "MEJOR RESULTADO GUARDADO"}
              </p>
              <p className="mt-2 text-4xl font-bold">
                {grade}
                <span className="text-lg font-normal opacity-60"> / 100</span>
              </p>
              <p className="mt-2 font-semibold">
                {passed ? "Aprobado" : "Reprobado"}
              </p>
            </div>
          </div>
          <div className="mt-5 grid gap-3 border-t border-current/10 pt-4 text-sm sm:grid-cols-2">
            <p className="flex items-center gap-2">
              <Award size={16} />
              Mejor nota: {progress.mejor_nota ?? result?.mejor_nota}/100
            </p>
            <p>Intentos restantes: {progress.intentos_restantes}</p>
          </div>
          {progress.aprobada && (
            <p className="mt-3 text-xs leading-6">
              La aprobación está guardada. Puedes continuar con la siguiente
              lección desde la navegación del curso.
            </p>
          )}
          {showResult && !exhausted && (
            <button
              className="btn btn-outline-secondary mt-4"
              type="button"
              onClick={retry}
            >
              <RotateCcw size={15} />
              {passed ? "Mejorar mi nota" : "Reintentar cuestionario"}
            </button>
          )}
        </section>
      )}
      {!data.preguntas.length ? (
        <p className="rounded-xl bg-slate-50 p-5 text-sm text-slate-500">
          Este cuestionario todavía no tiene preguntas. El instructor debe
          agregar al menos una para poder rendirlo.
        </p>
      ) : (
        <form onSubmit={submit} className="space-y-5">
          <fieldset disabled={disabled} className="space-y-5">
            {data.preguntas.map((q, index) => (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 p-5"
              >
                <h4 className="text-sm font-semibold leading-6">
                  {index + 1}. {q.enunciado}
                </h4>
                <div className="mt-4 space-y-2">
                  {q.opciones.map((option, i) => (
                    <label
                      key={i}
                      className={
                        "flex items-start gap-3 rounded-xl border p-3 text-sm leading-6 transition-colors " +
                        (answers[q.id] === i
                          ? "border-indigo-500 bg-indigo-50 text-indigo-900"
                          : "border-slate-200 text-slate-600")
                      }
                    >
                      <input
                        className="mt-1 size-4 shrink-0 accent-indigo-600"
                        type="radio"
                        name={"question-" + q.id}
                        checked={answers[q.id] === i}
                        onChange={() => setAnswers({ ...answers, [q.id]: i })}
                        required
                      />
                      <span className="break-words">{option}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </fieldset>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-slate-500">
              {Object.keys(answers).length} de {data.preguntas.length}{" "}
              respondidas
            </p>
            <button
              disabled={
                disabled ||
                Object.keys(answers).length !== data.preguntas.length
              }
              className="btn btn-primary"
            >
              <Send size={16} />
              {busy
                ? "Calificando…"
                : exhausted
                  ? "Intentos agotados"
                  : "Enviar respuestas"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
export default function QuizView({ lesson, onCompleted }) {
  const quiz = useResource("/lecciones/" + lesson.id + "/cuestionario");
  return (
    <RemoteState resource={quiz}>
      {quiz.data && (
        <QuizForm
          key={lesson.id}
          lesson={lesson}
          data={quiz.data}
          reload={quiz.reload}
          onCompleted={onCompleted}
        />
      )}
    </RemoteState>
  );
}
