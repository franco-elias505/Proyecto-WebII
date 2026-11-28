import { api } from "./api.js";
export const submitQuiz = (id, respuestas) =>
  api.post(`/lecciones/${id}/intentos`, { respuestas });
export const createQuestion = (id, data) =>
  api.post(`/lecciones/${id}/preguntas`, data);
export const updateQuestion = (id, data) => api.put(`/preguntas/${id}`, data);
export const deleteQuestion = (id) => api.delete(`/preguntas/${id}`);
