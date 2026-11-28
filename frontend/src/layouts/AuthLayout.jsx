import { BookOpen, CheckCircle2, FileQuestion, ArrowRight } from "lucide-react";
import Navbar from "../components/Navbar";

export default function AuthLayout({ title, description, children, footer }) {
  return (
    <>
      <Navbar />
      <main
        id="top"
        tabIndex={-1}
        className="auth-layout hero"
        data-enter
        data-enter-whole
      >
        <section className="auth-story" aria-labelledby="auth-story-title">
          <div className="auth-story-top">
            <span className="auth-brand-word">MiniAula</span>
            <span>Cursos cortos</span>
          </div>
          <div className="auth-story-copy">
            <p id="auth-story-title" className="auth-story-title">
              Un curso.
              <br />
              Un paso a la vez.
            </p>
            <p>
              Lee, practica y continúa desde donde te quedaste. Tu progreso se
              guarda en tu cuenta.
            </p>
          </div>
          <div className="auth-learning-path">
            {[
              [BookOpen, "Contenido", "Lecturas y videos"],
              [FileQuestion, "Cuestionarios", "Hasta 3 intentos"],
              [CheckCircle2, "Progreso", "Tu avance guardado"],
            ].map(([Icon, label, detail], i) => (
              <div className="auth-learning-step" key={label}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <Icon size={20} />
                <div>
                  <strong>{label}</strong>
                  <small>{detail}</small>
                </div>
                <ArrowRight size={16} />
              </div>
            ))}
          </div>
          <p className="auth-story-foot">Para estudiantes e instructores.</p>
        </section>
        <section className="auth-form-section">
          <div className="auth-form-content">
            <p className="catalog-eyebrow">Tu cuenta de MiniAula</p>
            <h1>{title}</h1>
            <p className="auth-form-description">{description}</p>
            {children}
            <div className="auth-form-footer">{footer}</div>
          </div>
        </section>
      </main>
    </>
  );
}
