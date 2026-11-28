import { api } from "./api.js";
export const updateProfile = (nombre) => api.put("/users/me", { nombre });
