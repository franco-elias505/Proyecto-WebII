import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  FileQuestion,
  LockKeyhole,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useResource } from "../hooks/useResource";
import { Avatar, Badge, CourseCover } from "./ui";

export default function CatalogHero({ course, count, user, loading }) {
  const detail = useResource(course ? "/cursos/" + course.id : null);
  return (
    <section
      className={"hero catalog-hero " + (user ? "catalog-hero-member" : "")}
      data-enter
      aria-labelledby="catalog-title"
    >
      <div className="wrap catalog-hero-inner">
        <div className="catalog-hero-copy hero-text">
          <p className="catalog-eyebrow">
            <span className="status-dot" />
            MiniAula · Cursos cortos
          </p>
          <h1 id="catalog-title">
            Cursos cortos,
            <br />
            lección a lección.
          </h1>
          <p className="hero-lead">
            Cursos de programación, diseño e idiomas. Sigue el temario, completa
            las lecciones y comprueba lo aprendido con cuestionarios.
          </p>
          <div className="hero-actions">
            <a href="#catalogo" className="btn btn-primary">
              Ver cursos
              <ArrowRight size={17} className="m-arrow" />
            </a>
            {user ? (
              <Link
                className="hero-secondary"
                to={
                  user.rol === "instructor"
                    ? "/instructor/cursos"
                    : "/mis-cursos"
                }
              >
                Ir a mis cursos
                <ArrowUpRight size={16} />
              </Link>
            ) : (
              <Link className="hero-secondary" to="/register">
                Crear cuenta
                <ArrowUpRight size={16} />
              </Link>
            )}
          </div>
          {count !== undefined && (
            <p className="hero-fact">
              {count} {count === 1 ? "curso publicado" : "cursos publicados"} ·
              Avance guardado en tu cuenta
            </p>
          )}
        </div>
        {!user && (
          <div
            className="hero__window course-window app-frame"
            data-visual
            data-enter-media
          >
            <div className="course-window-top">
              <span className="window-dots">
                <i />
                <i />
                <i />
              </span>
              <span>Dentro de un curso</span>
              <BookOpen size={15} />
            </div>
            {course ? (
              <div className="course-window-content">
                <div className="course-window-intro">
                  <Badge tone="indigo">{course.categoria}</Badge>
                  <p className="course-window-title">{course.titulo}</p>
                  <div className="course-window-author">
                    <Avatar
                      name={course.instructor_nombre || "Instructor"}
                      small
                    />
                    <span>{course.instructor_nombre}</span>
                  </div>
                  <Link
                    to={"/cursos/" + course.id}
                    className="btn btn-outline-secondary"
                  >
                    Ver temario
                    <ArrowUpRight size={15} />
                  </Link>
                </div>
                <div className="course-window-syllabus">
                  <div className="window-syllabus-heading">
                    <span>Temario</span>
                    <span>{course.total_lecciones} lecciones</span>
                  </div>
                  {detail.data ? (
                    detail.data.lecciones.slice(0, 3).map((lesson) => (
                      <Link
                        to={"/cursos/" + course.id}
                        className="window-lesson"
                        key={lesson.id}
                      >
                        <span className="window-lesson-number">
                          {String(lesson.orden).padStart(2, "0")}
                        </span>
                        <span className="window-lesson-title">
                          {lesson.titulo}
                          <small>
                            {lesson.tipo === "cuestionario"
                              ? "Cuestionario"
                              : "Contenido"}
                          </small>
                        </span>
                        {lesson.tipo === "cuestionario" ? (
                          <FileQuestion size={17} />
                        ) : (
                          <LockKeyhole size={16} />
                        )}
                      </Link>
                    ))
                  ) : detail.error ? (
                    <p className="text-sm text-slate-500">
                      Consulta el temario en el detalle del curso.
                    </p>
                  ) : (
                    <div className="skeleton h-36" />
                  )}
                </div>
                <div className="course-window-cover">
                  <CourseCover course={course} />
                </div>
              </div>
            ) : loading ? (
              <div className="hero-loading">
                <div className="skeleton h-5 w-48" />
                <div className="skeleton h-24 w-full" />
              </div>
            ) : (
              <div className="hero-loading">
                <BookOpen size={28} />
                <p>Consulta los cursos disponibles en el catálogo.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
