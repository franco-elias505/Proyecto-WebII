export const getHomePath = (role) =>
  role === "instructor"
    ? "/instructor/cursos"
    : role === "estudiante"
      ? "/mis-cursos"
      : "/cursos";

export function getReturnPath(path, role) {
  if (
    typeof path !== "string" ||
    !path.startsWith("/") ||
    path.startsWith("//") ||
    path.includes("\\")
  )
    return getHomePath(role);
  const pathname = path.split(/[?#]/)[0];
  if (["/login", "/register", "/", "/home"].includes(pathname))
    return getHomePath(role);
  if (pathname.startsWith("/instructor") && role !== "instructor")
    return getHomePath(role);
  if (
    (pathname === "/mis-cursos" || pathname.startsWith("/lecciones/")) &&
    role !== "estudiante"
  )
    return getHomePath(role);
  return path;
}
