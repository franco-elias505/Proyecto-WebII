import { api } from "./api.js";
import axiosClient from "../config/axiosClient.js";
export const createLesson = (courseId, data) =>
  api.post(`/cursos/${courseId}/lecciones`, data);
export const updateLesson = (id, data) => api.put(`/lecciones/${id}`, data);
export const deleteLesson = (id) => api.delete(`/lecciones/${id}`);
export const completeLesson = (id) => api.post(`/lecciones/${id}/completar`);
export const uploadLessonFile = (id, formData) =>
  api.post(`/lecciones/${id}/archivos`, formData);
export const deleteLessonFile = (id, fileId) =>
  api.delete(`/lecciones/${id}/archivos/${fileId}`);
export async function downloadLessonFile(id, file) {
  const { data } = await axiosClient.get(
    `/lecciones/${id}/archivos/${file.id}`,
    { responseType: "blob" },
  );
  const url = URL.createObjectURL(data);
  const link = document.createElement("a");
  link.href = url;
  link.download = file.nombre_original;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
