import { useState } from "react";
import { Plus, Pencil, Trash2, Save, X, CheckCircle2 } from "lucide-react";
import {
  createQuestion,
  updateQuestion,
  deleteQuestion,
} from "../services/QuizService";
import { useResource } from "../hooks/useResource";
import { RemoteState, ErrorNotice } from "./RemoteState";

function QuestionForm({ question, lessonId, onSaved, onCancel }) {
  const [text, setText] = useState(question?.enunciado || "");
  const [options, setOptions] = useState(question?.opciones || ["", ""]);
  const [correct, setCorrect] = useState(question?.indice_correcto ?? 0);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  async function save(event) {
    event.preventDefault();
    if (!text.trim() || options.some((v) => !v.trim())) {
      setError("Completa el enunciado y todas las opciones.");
      return;
    }
    setBusy(true);
    setError(null);
    const body = {
      enunciado: text.trim(),
      opciones: options.map((v) => v.trim()),
      indice_correcto: correct,
    };
    try {
      if (question) await updateQuestion(question.id, body);
      else await createQuestion(lessonId, body);
      onSaved();
    } catch (error) {
      setError(error);
    } finally {
      setBusy(false);
    }
  }
  return (
    <form
      onSubmit={save}
      className="mt-5 space-y-4 rounded-xl border border-indigo-100 bg-indigo-50/30 p-4"
    >
      <ErrorNotice error={error} />
      <fieldset disabled={busy} className="space-y-4">
        <div>
          <label htmlFor="question-text" className="form-label">
            Enunciado
          </label>
          <textarea
            id="question-text"
            required
            maxLength={1000}
            className="form-control"
            rows={3}
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </div>
        <p className="text-xs text-slate-500">
          Marca la respuesta correcta. Entre 2 y 10 opciones.
        </p>
        {options.map((option, index) => (
          <div key={index} className="flex items-center gap-2">
            <input
              type="radio"
              name="correct-answer"
              aria-label={`La opción ${index + 1} es correcta`}
              checked={correct === index}
              onChange={() => setCorrect(index)}
              className="size-4 shrink-0 accent-indigo-600"
            />
            <input
              className="form-control min-w-0 flex-1"
              aria-label={`Opción ${index + 1}`}
              placeholder={`Opción ${index + 1}`}
              required
              maxLength={1000}
              value={option}
              onChange={(e) =>
                setOptions(
                  options.map((v, i) => (i === index ? e.target.value : v)),
                )
              }
            />
            <button
              type="button"
              className="icon-button shrink-0"
              aria-label={`Eliminar opción ${index + 1}`}
              disabled={options.length <= 2}
              onClick={() => {
                setOptions(options.filter((_, i) => i !== index));
                setCorrect(
                  correct === index
                    ? 0
                    : correct > index
                      ? correct - 1
                      : correct,
                );
              }}
            >
              <X size={15} />
            </button>
          </div>
        ))}
        <button
          type="button"
          className="btn btn-outline-secondary btn-sm"
          disabled={options.length >= 10}
          onClick={() => setOptions([...options, ""])}
        >
          <Plus size={14} />
          Agregar opción
        </button>
        <div className="flex flex-wrap gap-2">
          <button className="btn btn-primary btn-sm">
            <Save size={14} />
            {busy ? "Guardando…" : "Guardar pregunta"}
          </button>
          <button
            type="button"
            className="btn btn-outline-secondary btn-sm"
            onClick={onCancel}
          >
            Cancelar
          </button>
        </div>
      </fieldset>
    </form>
  );
}
export default function QuestionEditor({ lessonId }) {
  const questions = useResource("/lecciones/" + lessonId + "/preguntas");
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  async function remove(question) {
    if (!window.confirm("¿Eliminar esta pregunta?")) return;
    setBusy(true);
    setError(null);
    try {
      await deleteQuestion(question.id);
      questions.reload();
    } catch (error) {
      setError(error);
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="mt-7 border-t border-slate-200 pt-7">
      <h3 className="mb-2 font-bold">Preguntas del cuestionario</h3>
      <p className="mb-5 text-xs leading-6 text-slate-500">
        La opción correcta solo está disponible para ti como instructor del
        curso.
      </p>
      <ErrorNotice error={error} />
      <RemoteState resource={questions}>
        {questions.data && (
          <div className="space-y-3">
            {questions.data.length ? (
              questions.data.map((q, index) => (
                <div
                  key={q.id}
                  className="rounded-xl border border-slate-200 p-4"
                >
                  <div className="flex items-start gap-2">
                    <h4 className="min-w-0 flex-1 text-sm font-semibold break-words">
                      {index + 1}. {q.enunciado}
                    </h4>
                    <button
                      className="icon-button shrink-0"
                      aria-label={`Editar pregunta ${index + 1}`}
                      disabled={busy}
                      onClick={() => setEditing(q)}
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      className="icon-button shrink-0"
                      aria-label={`Eliminar pregunta ${index + 1}`}
                      disabled={busy}
                      onClick={() => remove(q)}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <ul className="mt-3 space-y-2">
                    {q.opciones.map((option, i) => (
                      <li
                        key={i}
                        className={
                          "flex gap-2 text-xs leading-5 " +
                          (i === q.indice_correcto
                            ? "font-semibold text-emerald-600"
                            : "text-slate-500")
                        }
                      >
                        {i === q.indice_correcto && (
                          <CheckCircle2 size={14} className="mt-0.5 shrink-0" />
                        )}
                        {option}
                      </li>
                    ))}
                  </ul>
                </div>
              ))
            ) : (
              <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
                Todavía no hay preguntas. Agrega la primera para que tus
                estudiantes puedan rendir el cuestionario.
              </p>
            )}
          </div>
        )}
      </RemoteState>
      {editing ? (
        <QuestionForm
          key={editing.id || "new"}
          question={editing.id ? editing : null}
          lessonId={lessonId}
          onCancel={() => setEditing(null)}
          onSaved={() => {
            setEditing(null);
            questions.reload();
          }}
        />
      ) : (
        <button
          type="button"
          className="btn btn-outline-primary mt-4"
          disabled={busy}
          onClick={() => setEditing({})}
        >
          <Plus size={16} />
          Agregar pregunta
        </button>
      )}
    </section>
  );
}
