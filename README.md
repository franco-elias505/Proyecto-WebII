# MiniAula · Proyecto Web II

Plataforma de cursos cortos con NestJS, PostgreSQL y React (JavaScript, Vite).
La interfaz utiliza Tailwind CSS y Lucide Icons y consulta los datos de la API.

## Alcance

La aplicación incluye los módulos completos de autenticación y perfil, cursos,
lecciones y archivos, inscripción y progreso, cuestionarios y panel del instructor.
Todas las pantallas usan la API y PostgreSQL.

El estudiante puede inscribirse, completar lecturas y rendir cuestionarios (máximo
3 intentos, conservando la mejor nota). El acceso se valida en el servidor. El
instructor administra sus cursos y preguntas y consulta sus métricas reales.
El perfil permite editar el nombre; correo y rol se muestran como solo lectura.

## Preparar la base y cargar datos

Configura el `.env` de la raíz con `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`,
`DB_PASSWORD` y `JWT_SECRET`, siguiendo `.env.example`. La clave JWT debe tener
al menos 32 bytes. Para la base local existente se usa `webii_db` en el puerto
`5501`.

Si la base está vacía, aplica primero `database/migrations/001_esquema_inicial.sql`.
Desde la carpeta `backend`:

```powershell
npm ci
npm run db:seed
npm run start:dev
```

`db:seed` compila el backend, aplica la ampliación de archivos de lecciones
(`002_archivos_lecciones.sql`) y carga:

- 2 instructores y 3 estudiantes.
- 3 cursos publicados: JavaScript, diseño de interfaces e inglés.
- 15 lecciones con lecturas y estructura de cuestionarios.
- 9 inscripciones y sus estados de progreso para probar el acceso secuencial.

Las inscripciones y el progreso del seed permiten recorrer las pantallas con
distintos estados iniciales. El seed usa una transacción, evita duplicados al
repetirlo y conserva las cuentas, contraseñas, cursos e inscripciones existentes.

Todas las cuentas nuevas del seed usan la contraseña **`MiniAula123!`**:

| Correo | Rol | Uso |
| --- | --- | --- |
| instructor1@miniaula.test | Instructor | Administra JavaScript y diseño |
| instructor2@miniaula.test | Instructor | Administra inglés |
| estudiante1@miniaula.test | Estudiante | JavaScript 3/5, diseño 0/5 e inglés 5/5 |
| estudiante2@miniaula.test | Estudiante | JavaScript 1/5 y diseño 2/5 |
| estudiante3@miniaula.test | Estudiante | Inicio de cursos e inglés 1/5 |

Si modificas el avance después, ejecutar el seed conserva esos cambios. Las
credenciales anteriores corresponden únicamente a las cuentas de prueba creadas
por este script.

## Abrir la interfaz

Desde la carpeta `frontend`, en otra terminal:

```powershell
npm ci
npm run dev
```

Abre la dirección que imprime Vite. El catálogo consulta PostgreSQL a través de
la API. Inicia sesión como instructor para crear, editar, publicar y archivar
cursos, organizar lecciones y subir archivos. Usa una cuenta de estudiante del
seed para abrir las lecturas permitidas por su progreso guardado.

`frontend/.env.example` define `VITE_API_URL=/api`. Vite reenvía las peticiones al
backend local en el puerto 3000. `FRONTEND_ORIGIN` controla CORS y por defecto es
`http://localhost:5173`. `API_PROXY_TARGET` permite cambiar el destino local de Vite.

Swagger está en [API Docs](http://localhost:3000/api/docs). Inicia sesión y pega
el `accessToken` en Authorize para probar las rutas protegidas.

## Cursos y lecciones

| Requisito | Implementación |
| --- | --- |
| RF-04 | Catálogo público, búsqueda por título, categorías y paginación |
| RF-05 | Detalle público y temario sin contenido ni adjuntos |
| RF-06 | Creación en borrador y edición de cursos propios |
| RF-07 | Publicación y archivo por el instructor dueño |
| RF-08 | Creación, edición y eliminación de lecciones, texto y enlace a video |
| RF-09 | Reordenamiento transaccional con todos los IDs del curso |
| RF-10 | Temario con estados y acceso según inscripción y avance |
| RN-01 | Verificación del avance previo y aprobación de cuestionarios en el servidor |
| RN-02 | Las rutas de cursos y lecciones omiten respuestas correctas |
| RN-05 | Catálogo de publicados y al menos una lección para publicar |
| RN-06 | Un curso con inscritos solo puede archivarse |
| RN-07 | Guards y servicios comprueban el instructor dueño |
| RN-08 | Estados del estudiante consultados con la identidad del JWT |

Rutas principales:

- `GET /api/cursos` y `GET /api/cursos/categorias`.
- `GET`, `PUT` y `DELETE /api/cursos/:id`; `POST /api/cursos`.
- `PATCH /api/cursos/:id/estado`.
- `GET /api/instructor/cursos` y `GET /api/instructor/cursos/:id`.
- `POST` y `GET /api/cursos/:id/lecciones`.
- `GET`, `PUT` y `DELETE /api/lecciones/:id`.
- `PATCH /api/cursos/:id/lecciones/orden`.
- `POST /api/lecciones/:id/archivos`.
- `GET` y `DELETE /api/lecciones/:id/archivos/:archivoId`.

El tipo de una lección existente es fijo. Los inscritos conservan acceso a cursos
archivados. Se impide eliminar la última lección de un curso publicado. Agregar o
eliminar lecciones recalcula la finalización; modificar la nota mínima reevalúa
el estado con la mejor nota guardada.

## Archivos

El campo multipart `archivo` se procesa en el backend mediante
`express-fileupload`, después de comprobar autenticación y propietario. Se admite
un archivo por solicitud, hasta 25 MB inclusive (26 214 400 bytes): PDF, PNG,
JPEG, MP4 o WebM. Se comprueban
el tipo declarado, la firma, el tamaño y que la lección sea de contenido.

Los archivos se guardan con nombres UUID en `backend/uploads` o `UPLOAD_DIR`.
Los metadatos quedan en PostgreSQL. Descargar exige JWT y permiso sobre la
lección. Eliminar un adjunto, lección o curso retira los archivos correspondientes.
Los archivos y el `.env` quedan ignorados por Git.

## Docker

Con Docker Desktop y `JWT_SECRET` configurado en el `.env` de la raíz:

```powershell
docker compose up --build
```

- Frontend: [MiniAula](http://localhost:8080).
- Swagger: [API Docs](http://localhost:3000/api/docs).
- PostgreSQL: puerto 5432 por defecto.

Compose usa `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD` y `POSTGRES_PORT`
para su instancia. `DB_*` corresponde a la ejecución local de NestJS. Dentro de
Compose el backend se conecta a `postgres:5432`.

Las migraciones se aplican automáticamente al crear un volumen vacío. En un
volumen antiguo aplica primero la migración 002. Con ambas migraciones listas,
puedes cargar el seed del contenedor:

```powershell
docker compose exec backend node dist/scripts/seed.js
```

Los volúmenes `postgres_data` y `lesson_uploads` conservan los datos y archivos.
`docker compose down` detiene los servicios conservando esos volúmenes.

## Verificaciones

Desde `frontend`:

```powershell
npm run build
npm run lint
```

Desde `backend`, con PostgreSQL y ambas migraciones aplicadas:

```powershell
npm run build
npm run lint
npm test -- --runInBand
npm run test:e2e -- --runInBand
npm run test:integration
```

La integración crea datos temporales y los elimina al terminar. Verifica permisos,
catálogo, edición, publicación, orden, archivos protegidos, perfil, preguntas,
inscripción duplicada concurrente, bloqueo secuencial, tres intentos simultáneos,
mejor nota y métricas reales del instructor.

## Recorrido de los módulos

- **Estudiante:** entra al catálogo, abre un curso y pulsa Inscribirme. En Mis
  cursos puedes Empezar, Continuar o Repasar. Marca las lecturas como completadas
  para habilitar la siguiente lección. Los cuestionarios muestran nota, aprobación,
  mejor nota y los intentos restantes, también después de recargar la página.
- **Instructor:** en Mis cursos abre Editar curso. Crea una lección de tipo
  Cuestionario y guarda. Vuelve a editarla para agregar, editar o eliminar preguntas,
  sus opciones y la respuesta correcta. La nota mínima se configura en esa lección.
- **Panel:** pulsa Ver analíticas en un curso propio. Muestra inscritos, avance
  promedio, promedio de mejores notas de cuestionarios intentados, estudiantes que
  terminaron y el mayor grupo detenido en una lección. Sin notas se muestra Sin notas.
- **Perfil:** menú del avatar → Mi perfil. El nombre actualizado se conserva en
  PostgreSQL y se refleja en la sesión.

Rutas adicionales documentadas en Swagger:

- `GET / PUT /api/users/me`.
- `POST /api/cursos/:id/inscripcion` (`/inscribirme` sigue disponible).
- `GET /api/inscripciones/mias` (también `/estudiante/cursos`).
- `GET /api/cursos/:id/inscripcion` y `GET /api/cursos/:id/progreso`.
- `POST /api/lecciones/:id/completar`.
- `GET /api/lecciones/:id/cuestionario`.
- `POST /api/lecciones/:id/intentos` (también `/cuestionario/responder`).
- `GET / POST /api/lecciones/:id/preguntas`, `PUT / DELETE /api/preguntas/:id`.
- `GET /api/instructor/cursos/:id/resumen`.

Las preguntas con la respuesta correcta solo se entregan al instructor dueño para
su edición. El estudiante recibe enunciado y opciones; la calificación se realiza
en el servidor. Cada envío válido consume un intento incluso si ya había aprobado.
Los envíos incompletos o con opciones inválidas no consumen intentos. No se permite
cancelar una inscripción con intentos registrados para evitar reiniciar el límite.
Las operaciones de inscripción y avance se serializan con el bloqueo del curso.

La retención mide estudiantes que tienen habilitada cada lección según su progreso
actual; no representa un registro de visitas. La mayor caída se calcula entre las
lecciones habilitadas sucesivas y, en la última, contra quienes la completaron.
Los promedios usan todas las lecciones actuales y las mejores notas persistidas;
no se inventan calificaciones para estudiantes que aún no rindieron.

La API incluye Helmet, CORS para el frontend y registro de solicitudes con Morgan.
Las contraseñas y los tokens no se incluyen en esos logs. El frontend conserva el
acceso a cursos archivados desde Mis cursos para quienes ya están inscritos.

## Organización del frontend

La navegación sigue como guía el ejemplo del docente:
[practicareact](https://github.com/jmacboy/ing-web-2-2026-2/tree/main/practicareact).

- `routes/RouterConfig.jsx`: rutas públicas, de sesión y por rol.
- `routes/AuthenticatedRoute.jsx`: comprueba sesión y rol antes de renderizar.
- `routes/NavigationHandler.jsx` y `config/navigationRef.js`: permiten navegar
  desde el cliente HTTP cuando la API responde 401.
- `config/axiosClient.js`: instancia Axios con `VITE_API_URL`, token Bearer,
  normalización de errores, cancelación y cierre de la sesión que expiró.
- `services/TokenService.js`: acceso centralizado al token y al usuario guardados.
- `services/*Service.js`: operaciones de autenticación, cursos, lecciones,
  inscripciones, preguntas y perfil. Los componentes no hacen peticiones directas.
- `components/Navbar.jsx` y `config/menuItems.js`: menú compartido según el rol,
  enlaces activos y navegación móvil.

La raíz lleva al catálogo si no hay sesión y al espacio del rol si la hay.
El login conserva la ruta solicitada (incluidos filtros y anclas), evita destinos
externos y respeta los permisos del rol. Logout y expiración reemplazan la entrada
de navegación. Las rutas desconocidas muestran una página de no encontrado.

Las pruebas del cliente y de los destinos de navegación se ejecutan desde
`frontend` con `npm test`.

## Organización del backend

La estructura toma como guía el ejemplo
[nestapi del docente](https://github.com/jmacboy/ing-web-2-2026-2/tree/main/nestapi).
Su integración de entidades y repositorios se aplica aquí con Sequelize y PostgreSQL.

- Los controladores, servicios y repositorios están agrupados por dominio.
  Los DTOs con validación y los modelos de las tablas se organizan en `dto/`
  y `entities/` dentro de sus módulos.
- `ConfigModule` carga el `.env` de la raíz y `ConfigService` suministra las
  opciones de PostgreSQL, JWT, CORS, puerto y almacenamiento de adjuntos.
- `DatabaseModule` configura `SequelizeModule.forRootAsync`. Cada dominio registra
  sus modelos con `forFeature`; los repositorios reciben `@InjectModel` y la
  conexión para consultas transaccionales se obtiene con `@InjectConnection`.
- Los CRUD de usuarios, cursos, lecciones, inscripciones y preguntas utilizan los
  modelos. El SQL parametrizado de listados, retención, reordenamiento y avance
  conserva las consultas específicas de PostgreSQL y comparte la misma transacción.
- Los controladores delegan en servicios. Guards, validación y el filtro global
  mantienen los permisos por rol/propietario y el formato de errores de la API.

Los modelos mapean las tablas existentes. `synchronize: false` evita que el ORM
modifique el esquema; las migraciones siguen definiendo índices, claves foráneas
y restricciones, incluidas las relaciones compuestas del progreso.
Los modelos omiten por defecto `password_hash` e `indice_correcto`; su uso explícito
queda limitado a autenticación y edición/calificación de cuestionarios.

La conexión de la app es administrada y cerrada por Nest. Los scripts de migración
y seed usan una conexión independiente con las mismas opciones de PostgreSQL,
y la cierran al terminar. Las respuestas y rutas de la API mantienen la compatibilidad
con el frontend.
