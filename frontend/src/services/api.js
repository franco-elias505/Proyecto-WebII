import axiosClient from "../config/axiosClient.js";

// Shared response handling for remote-data hooks and domain services.
export const api = {
  get: (path, signal) =>
    axiosClient.get(path, { signal }).then((response) => response.data),
  post: (path, body) =>
    axiosClient.post(path, body).then((response) => response.data),
  put: (path, body) =>
    axiosClient.put(path, body).then((response) => response.data),
  patch: (path, body) =>
    axiosClient.patch(path, body).then((response) => response.data),
  delete: (path) => axiosClient.delete(path).then((response) => response.data),
};
