GATE: OPEN 9 (rounds used up)

# Revisión visual de MiniAula

Aplicación: http://localhost:8080/cursos. Fecha: 28 de noviembre de 2026.

La compilación de producción, ESLint y las cinco pruebas de navegación pasan. Docker sirve el frontend actualizado. Las peticiones reales devuelven tres cursos publicados y cinco lecciones en el curso destacado; catálogo, login y módulo de movimiento responden HTTP 200.

## Diseño y alcance

Tipo: software. Identidad original slate/white/índigo; se conserva el color indicado por el usuario, que prevalece sobre la prohibición de violeta de la skill. Tipografía local Chivo + Chivo Mono; hero centrado con vista previa del curso real; radios suaves, botones sólidos y un momento line-carries-colour. Sin shaders ni escenas que distraigan de estudiar o editar cursos. Los módulos suministrados se copiaron sin cambios.

Voz: español claro e instructivo, títulos concretos y acciones directas. El catálogo y los formularios reciben una nueva jerarquía visual; las inscripciones se presentan en filas con progreso exacto y acción contextual. Las vistas de edición, lecciones, perfil y analíticas comparten controles, tipografía y colores de estado. No hay datos mock ni controles de demo.

## Verificación

El verificador completo se ejecutó a 1440, 1024, 820, 768 y 390 px; sus hallazgos motivaron mejoras de contraste, foco, etiquetas y extractos de curso. Las tres rondas finales comprobaron el catálogo a 1440 y 390 px, con barrido de desbordamiento y colisiones a 320 px. En la última ronda pasan text-contrast, collide, off-viewport, focus-visible, field-label, a11y-name, links, hero-enter, moment-none, font-load y form-fields.

copy-lint sobre el HTML renderizado final: 0 FAIL y 0 WARN. La comprobación inicial de layout incluyó 1440×900, 1024×768, 820×1180, 768×1024 y 390×844. Hay capturas finales en esos tamaños, además de login y detalle público. Las pantallas privadas no se recorrieron visualmente con sesiones de ambos roles; la prueba funcional automatizada cubre navegación y autenticación, no todos los clics de edición.

Rendimiento: 0 FAIL y 2 WARN por carga elevada de CPU del equipo. Transferencia aproximada 618 KiB, 16–17 peticiones, dos fuentes locales de 58.6 KiB y ninguna petición rota. Medianas locales: LCP 496 ms en escritorio y 356 ms en móvil; CLS 0.094 y 0.000. Son medidas de Chrome sin ventana en este equipo, no métricas de usuarios reales.

## Excepciones aplicadas

- **no-visual**: The live app-frame displays a real PostgreSQL course, its teacher and syllabus, with working links. This is actual product UI rather than a decorative image or mock. Objetivo: `main#top > section.hero.catalog-hero "Cursos cortos, lección a lección."`.
- **cta**: Each actual catalogue item already has a Ver curso action. A marketing closing CTA would duplicate controls below an interactive database collection. Objetivo: `section#catalogo "Catálogo de cursos"`.
- **container-edges**: The React mount div wraps the semantic header, main and footer. It is the framework mount required by the existing stack, not stray visible page content. Objetivo: `div#root "Saltar al contenidoMiniAulaCatálogoInici"`.
- **container-edges**: This overlay is created by the skill line-carries-colour module, copied unchanged. Its inset, z-index and cover are explicitly required by that module and the controls remain accessible. Objetivo: `section#catalogo > div.mo-lc__stage`.

Las excepciones reconocen la interfaz real del curso, sus acciones propias, el contenedor de React y la capa original del módulo de movimiento. Una excepción de alineación antigua quedó sin coincidencia tras corregir la cabecera; no convierte ningún fallo en aprobado.

## Observaciones abiertas

No se forzó la colección de cursos ni el pie de página a ocupar pantallas completas. La aplicación tiene un encabezado persistente y listas cuya longitud depende de PostgreSQL. La vista previa mantiene su ancho y composición interna para poder leerse como una interfaz real. Los nueve hallazgos exactos de la última ronda son:

1. **hero-screen** — `main#top > section.hero.catalog-hero > div.wrap.catalog-hero-inner > div.hero__window.course-window "Dentro de un cursoIdiomasInglés para con"`.
   a strip docked in the hero is 312px tall: at most 96px on a desktop (SR-1)
2. **section-height** — `div#root > div.app-shell > footer.app-container.app-footer "MiniAulaCursos cortos. Contenido, prácti"`.
   the section is 101px tall (0.1 screens), 799px short of one screen (900px): every section after the hero is one screen or two, 2px either way (SR-2)
3. **section-height** — `section#catalogo "Elige tu siguiente cursoCatálogo de curs"`.
   the scene's section is 967px tall (1.1 screens), 67px over one screen (900px): every section after the hero is one screen or two, 2px either way; a pinned scene is (hold + 1) screens tall, so write data-big-scene-opts='{"hold": 1}' (two screens) and keep --h on the section (SR-2)
4. **section-height** — `main#top > section.hero.catalog-hero "MiniAula · Cursos cortosCursos cortos,le"`.
   the section starts at 80px, 80px below the screen grid (0 x 900px): sections start on whole screens (SR-2)
5. **one-section** — `div#root > div.app-shell > footer.app-container.app-footer "MiniAulaCursos cortos. Contenido, prácti"`.
   the screen at scroll 1068px (the top of section 3) shows 101px of section 3 and the content of 2 sections, over 24px each beside section 2: a screen shows one section (another may peek 8px, 24px WARN) (SR-4)
6. **container-edges** — `section#catalogo > div.catalog-section-inner.wrap "Elige tu siguiente cursoCatálogo de curs"`.
   the .wrap has z-index auto beside a layer: 1 or more (and 1 more like it: "MiniAulaCursos cortos. C") (SR-6)
7. **container-edges** — `div.wrap.catalog-hero-inner > div.hero__window.course-window > div.course-window-top > span:nth-of-type(2) "Dentro de un curso"`.
   1 text block starts on a left line at x 672, 592px from the container's left: text starts on the container's left, or on one split line (x 623, 732, 841) (SR-6)
8. **container-edges** — `main#top > section.hero.catalog-hero > div.wrap.catalog-hero-inner > div.hero__window.course-window "Dentro de un cursoIdiomasInglés para con"`.
   a box over half the container wide runs 200-1240px, not on the container's lines at 80-1360px (SR-6)
9. **row-lines** — `section.hero.catalog-hero > div.wrap.catalog-hero-inner > div.hero__window.course-window > div.course-window-content "IdiomasInglés para conectar con el mundo"`.
   a row of 3 items: its first item starts at 201px, the container's left line at 80px; its last item ends at 1239px, the container's right line at 1360px (2px either way) (SR-7)

## Advertencias conservadas

El detector de copy del navegador usa ejemplos y heurísticas en inglés: conserva advertencias para los títulos editables de cursos en español y para «Crear cuenta»/«Ver temario». También avisa de repetir Crear cuenta en cabecera y hero, del volumen de texto de una colección real, y de las capas y alineaciones internas del momento suministrado. copy-lint propiamente dicho no encontró advertencias. Estos avisos no se presentan como comprobaciones aprobadas.

## Material y publicación

MiniAula y su logo son los existentes; no se acuñó un nombre ni se inventaron hechos, precios, contactos o testimonios. No se requieren fotografías, renders ni recursos de terceros para las portadas tipográficas por categoría. No hay imágenes de sustitución ni slots pendientes. Se incluyó una captura real para compartir; el dominio canónico y la URL absoluta pública de esa imagen se definirán al desplegar. Los formularios envían a la API real y no a una dirección .example. Licencias de Chivo y Chivo Mono incluidas en public/taste.

Los cambios permanecen en el espacio de trabajo; esta tarea no incluye commit ni push.
