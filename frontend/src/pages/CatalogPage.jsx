import { Link, useSearchParams } from "react-router-dom";
import { Search, ArrowUpRight, X, BookOpen } from "lucide-react";
import { useResource } from "../hooks/useResource";
import { useAuth } from "../hooks/useAuth";
import { RemoteState } from "../components/RemoteState";
import { CourseCard, EmptyState, PaginationControl } from "../components/ui";
import CatalogHero from "../components/CatalogHero";

export default function CatalogPage() {
  const [params, setParams] = useSearchParams();
  const { user } = useAuth();
  const query = new URLSearchParams(params);
  query.set("limit", "6");
  const courses = useResource("/cursos?" + query);
  const featured = useResource("/cursos?limit=1");
  const categories = useResource("/cursos/categorias");
  function filter(key, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    next.delete("page");
    setParams(next, { replace: true });
  }
  return (
    <>
      <CatalogHero
        loading={featured.loading}
        course={featured.data?.data[0]}
        count={featured.data?.total}
        user={user}
      />
      <section
        id="catalogo"
        className="catalog-section"
        data-moment="line-carries-colour"
        data-moment-opts='{"from":"base"}'
      >
        <div className="catalog-section-inner wrap">
          <div className="catalog-section-head">
            <div>
              <p className="catalog-eyebrow">
                <BookOpen size={14} />
                Elige tu siguiente curso
              </p>
              <h2>Catálogo de cursos</h2>
            </div>
            {user?.rol === "instructor" && (
              <Link className="hero-secondary" to="/instructor/cursos">
                Gestionar mis cursos
                <ArrowUpRight size={16} />
              </Link>
            )}
          </div>
          <div className="catalog-toolbar">
            <div className="category-tabs" aria-label="Filtrar por categoría">
              {["Todas", ...(categories.data || [])].map((category) => (
                <button
                  key={category}
                  aria-pressed={
                    (params.get("categoria") || "Todas") === category
                  }
                  onClick={() =>
                    filter("categoria", category === "Todas" ? "" : category)
                  }
                >
                  {category}
                </button>
              ))}
            </div>
            <div className="catalog-search-field">
              <label htmlFor="catalog-search" className="form-label">
                Buscar por título
              </label>
              <div className="catalog-search">
                <Search size={17} />
                <input
                  id="catalog-search"
                  placeholder="Buscar un curso"
                  maxLength={200}
                  value={params.get("q") || ""}
                  onChange={(e) => filter("q", e.target.value)}
                />
                {params.get("q") && (
                  <button
                    aria-label="Limpiar búsqueda"
                    onClick={() => filter("q", "")}
                  >
                    <X size={15} />
                  </button>
                )}
              </div>
            </div>
          </div>
          <RemoteState resource={courses}>
            {courses.data && (
              <>
                {courses.data.data.length ? (
                  <div className="course-catalog-grid">
                    {courses.data.data.map((course) => (
                      <CourseCard key={course.id} course={course} />
                    ))}
                  </div>
                ) : (
                  <EmptyState
                    title="No encontramos cursos"
                    description="Prueba con otro título o elimina los filtros de búsqueda."
                    action={
                      <button
                        className="btn btn-outline-primary"
                        onClick={() => setParams({})}
                      >
                        Ver todos los cursos
                      </button>
                    }
                  />
                )}
                <PaginationControl
                  data={courses.data}
                  onPage={(page) => {
                    const next = new URLSearchParams(params);
                    next.set("page", page);
                    setParams(next);
                  }}
                />
              </>
            )}
          </RemoteState>
        </div>
      </section>
    </>
  );
}
