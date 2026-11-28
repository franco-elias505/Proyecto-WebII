import { api } from "./api.js";
export const createCourse = (data) => api.post("/cursos", data);
export const updateCourse = (id, data) => api.put(`/cursos/${id}`, data);
export const changeCourseState = (id, estado) =>
  api.patch(`/cursos/${id}/estado`, { estado });
export const deleteCourse = (id) => api.delete(`/cursos/${id}`);
export const reorderLessons = (id, lecciones) =>
  api.patch(`/cursos/${id}/lecciones/orden`, { lecciones });
