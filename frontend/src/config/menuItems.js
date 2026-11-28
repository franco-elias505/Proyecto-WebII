export function getMenuItems(role) {
  const items = [{ label: "Catálogo", to: "/cursos" }];
  if (role === "estudiante")
    items.push({ label: "Mis cursos", to: "/mis-cursos" });
  if (role === "instructor")
    items.push({ label: "Mis cursos", to: "/instructor/cursos" });
  return items;
}
