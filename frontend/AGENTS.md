 Actúa como un Senior Product Designer (UI/UX) y Frontend Architect experto en React. Necesito que diseñes y construyas la interfaz completa en React (JavaScript, Vite) + Tailwind CSS + Lucide Icons para "MiniAula", una plataforma web de cursos cortos (Mini LMS) que presentaremos en una feria universitaria de tecnología[cite: 1, 4].
\

\
\### 1. Identidad Visual y Dirección de Arte (Objetivo: Ganar en Feria)
\
\- \*\*Estética:\*\* EdTech moderno, limpio y de alto contraste (inspirado en Linear, Stripe y Vercel). Evita el aspecto genérico o de wireframe gris.
\
\- \*\*Paleta de colores:\*\* Fondo base \`#F8FAFC\` (Slate 50), tarjetas en blanco puro \`#FFFFFF\` con bordes sutiles \`#E2E8F0\` y sombras suaves (\`shadow-sm\`), color primario Índigo vibrante (\`#4F46E5\` / hover \`#4338CA\`), acentos Esmeralda (\`#10B981\`) para lecciones completadas/aprobadas, Ámbar (\`#F59E0B\`) para borradores/advertencias, y Rosa (\`#F43F5E\`) para bloqueos o reprobados.
\
\- \*\*Tipografía y Micro-interacciones:\*\* Jerarquía tipográfica clara, badges tipo píldora (pill badges), barras de progreso animadas, transiciones suaves en hover y diseño 100% responsivo (desde móviles de 375px hasta pantallas de escritorio).
\

\
\### 2. Pantallas y Flujos Obligatorios (2 Roles: Estudiante e Instructor)
\

\
\#### A. Vistas Públicas y Autenticación
\
1\. \*\*Navbar Global Persistente:\*\* Logo "MiniAula" con isotipo moderno, enlaces dinámicos según el rol (Catálogo, Mis cursos, Panel de Instructor) y menú de avatar con iniciales del usuario y botón de cerrar sesión[cite: 1, 4, 5].
\
2\. \*\*Catálogo de Cursos (Público):\*\*
\
&#x20;  \- Encabezado atractivo con barra de búsqueda en tiempo real por título y filtros tipo píldora por categoría (\*Todas, Programación, Diseño, Idiomas\*)[cite: 2, 5].
\
&#x20;  \- Grid de tarjetas de curso modernas: portada con degradado temático e ícono/ilustración, badge de nivel (\*Básico, Intermedio, Avanzado\*), título, nombre del instructor, cantidad de lecciones y botón "Ver curso"[cite: 5].
\
&#x20;  \- Paginación limpia en la parte inferior[cite: 2, 5].
\
3\. \*\*Detalle del Curso (Pre-inscripción):\*\*
\
&#x20;  \- Hero del curso con descripción, instructor, nivel, cantidad de lecciones y tarjeta lateral fija (sticky) con botón principal "Inscribirse ahora" (o "Ir al curso" si ya está inscrito)[cite: 2, 9].
\
&#x20;  \- \*\*Temario del curso:\*\* Lista ordenada de lecciones mostrando título, tipo (\*Video/Lectura\* o \*Cuestionario\*) e ícono de candado cerrado, sin mostrar el contenido interno[cite: 2, 9].
\
4\. \*\*Login y Registro:\*\* Diseño dividido (split-screen) con tarjeta de formulario limpia, selector visual de rol en el registro (\*Soy Estudiante\* / \*Soy Instructor\*), mensajes de validación por campo y alerta clara para errores de API[cite: 1, 4, 5].
\

\
\#### B. Vistas del Rol Estudiante
\
5\. \*\*Mis Cursos (Dashboard Estudiante):\*\*
\
&#x20;  \- Tarjetas horizontales de los cursos inscritos mostrando portada, instructor, categoría, barra de progreso visual con porcentaje exacto (\`3 de 5 lecciones · 60%\`) y botón de acción contextual: \*"Empezar"\* (0%), \*"Continuar"\* (1-99%) o \*"Repasar"\* (100%)[cite: 2, 7].
\
6\. \*\*Reproductor de Lección (Vista estrella del proyecto):\*\*
\
&#x20;  \- Layout de dos columnas:
\
&#x20;    \- \*\*Sidebar izquierdo (Temario secuencial):\*\* Barra de progreso general del curso y lista interactiva de lecciones con 3 estados visuales muy claros:
\
&#x20;      1\. \*Completada:\* Check verde esmeralda[cite: 2, 6].
\
&#x20;      2\. \*Actual:\* Fondo índigo suave, borde activo e indicador de reproducción[cite: 6].
\
&#x20;      3\. \*Bloqueada:\* Candado, texto atenuado, cursor \`not-allowed\` y tooltip explicando \*"Completa la lección anterior para desbloquear"\*[cite: 1, 2, 6].
\
&#x20;    \- \*\*Área principal:\*\* Título de la lección, contenedor de video responsivo 16:9 estilizado, contenido de lectura bien formateado y barra inferior con botones \*"← Anterior"\* y \*"Marcar como completada"\* (con estado visual de éxito al completar)[cite: 2, 6].
\
7\. \*\*Vista de Cuestionario y Resultados:\*\*
\
&#x20;  \- Encabezado con título del cuestionario, badge de intentos (\`Intento 2 de 3\`) y nota mínima de aprobación (\`Nota mínima: 70\`)[cite: 2, 3, 6].
\
&#x20;  \- Tarjetas de preguntas de opción múltiple con botones tipo radio estilizados como tarjetas seleccionables[cite: 2, 6].
\
&#x20;  \- \*\*Panel lateral de Resultado:\*\* Muestra puntaje grande (\`80 / 100\`), badge de estado (\*Aprobado\* en verde o \*Reprobado\* en rojo), \*"Mejor nota histórica"\*, \*"Intentos restantes"\* y botón \*"Siguiente lección"\* (si aprobó) o \*"Reintentar cuestionario"\* (si le quedan intentos)[cite: 2, 3, 6].
\
8\. \*\*Perfil de Usuario:\*\* Vista limpia para editar nombre y visualizar correo y rol[cite: 2, 5].
\

\
\#### C. Vistas del Rol Instructor
\
9\. \*\*Mis Cursos (Gestión Instructor):\*\* Listado de cursos propios con badges de estado (\*Borrador\*, \*Publicado\*, \*Archivado\*), métricas rápidas y botones para \*Editar\*, \*Publicar/Archivar\* y \*Ver Analíticas\*[cite: 2, 8].
\
10\. \*\*Editor de Curso y Lecciones:\*\*
\
&#x20;   \- \*\*Columna izquierda:\*\* Formulario con Título, Categoría, Nivel, Descripción y botones superiores \*"Guardar cambios"\* y \*"Publicar curso"\*[cite: 7].
\
&#x20;   \- \*\*Columna derecha:\*\* Lista de lecciones con ícono de arrastre (drag handle) y botones subir/bajar para reordenar, diferenciando badges de \*Contenido\* vs \*Cuestionario\*, botón \*"+ Agregar lección"\* y modal/drawer para editar lección (texto + URL de video) o gestionar preguntas de cuestionario (enunciado, opciones, respuesta correcta y nota mínima)[cite: 2, 7, 8].
\
11\. \*\*Panel de Analíticas del Curso (Impacto visual para feria):\*\*
\
&#x20;   \- 4 tarjetas KPI superiores con iconos: \*Inscritos totales\*, \*Progreso promedio (%)\*, \*Nota promedio\* y \*Estudiantes que completaron\*[cite: 2, 8].
\
&#x20;   \- Gráfico de barras horizontales tipo embudo: \*"Estudiantes que llegaron a cada lección"\* mostrando la retención por lección y destacando con un banner de alerta inteligente el cuello de botella exacto (ej. \*"Mayor caída: 14 estudiantes se detienen en 3. Express básico y no llegan al cuestionario"\*)[cite: 2, 8].
\

\
\### 3. Requisitos Técnicos de Arquitectura Frontend
\
\- Usa datos mock realistas en español (cursos de programación, diseño UI e inglés) para que todas las vistas sean navegables e interactivas desde el primer segundo[cite: 5].
\
\- Incluye un selector flotante discreto en una esquina ("Demo Modo: Estudiante / Instructor") solo para previsualizar ambos roles fácilmente, manteniendo la estructura de rutas limpias para conectar luego con React Router y Axios.
\
\- Implementa estados de UI profesionales en cada vista: \*\*Skeleton loaders\*\* elegantes para carga, \*\*Empty states\*\* ilustrados cuando no hay resultados, y \*\*Banners de error\*\*[cite: 4].
\
\- Separa los componentes de forma modular (\`components/\`, \`pages/\`, \`layouts/\`) usando código limpio en JavaScript (\`.jsx\`)[cite: 4, 11].