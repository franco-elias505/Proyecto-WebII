import { api } from "./api.js";
export const enrollInCourse = (id) => api.post(`/cursos/${id}/inscripcion`);
