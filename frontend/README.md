# MiniAula · Frontend

React con JavaScript, Vite, React Router, Tailwind CSS y Lucide. El catálogo, las inscripciones, el progreso y los resultados consumen la API real; no hay modo demo.

## Desarrollo

```sh
npm ci
npm run dev
```

Configura `VITE_API_URL` siguiendo `.env.example`. Con Docker Compose, la aplicación se sirve en http://localhost:8080 y Nginx envía las llamadas `/api` al backend.

```sh
npm run lint
npm test
npm run build
```

## Interfaz

- `src/styles/Design.css`: colores, tipografía, espacios, controles y adaptación móvil. La identidad conserva índigo, slate y los colores de estado del proyecto.
- `src/components/ui.jsx`: portadas por categoría, tarjetas, progreso, cabeceras y paginación.
- `src/components/CatalogHero.jsx`: curso destacado y temario obtenidos de la API; estados de carga y ausencia de datos.
- `src/components/Navbar.jsx`: navegación según el rol, menú de usuario y navegación móvil.
- `src/layouts/`: estructura general y formularios de autenticación.
- `src/components/TasteMotion.jsx`: integra los módulos de movimiento locales y limpia sus efectos al cambiar de ruta. Las preferencias de movimiento reducido se respetan.
- `public/taste/`: módulos originales de movimiento de design-taste-frontend, sin modificaciones. Las fuentes Chivo y Chivo Mono se sirven localmente; sus licencias están en esta carpeta.

Las rutas están en `src/routes/RouterConfig.jsx`; las peticiones se separan por dominio en `src/services/`. Mantén las vistas de edición y estudio compactas: los formularios y listas crecen según los datos disponibles.
