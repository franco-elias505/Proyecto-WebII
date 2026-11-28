import axios from "axios";
import { getToken, removeToken } from "../services/TokenService.js";
import { navigateTo } from "./navigationRef.js";

const axiosClient = axios.create({
  baseURL: (import.meta.env?.VITE_API_URL || "/api").replace(/\/$/, ""),
});

axiosClient.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

axiosClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (axios.isCancel(error)) return Promise.reject(error);
    const status = error.response?.status;
    const requestToken = error.config?.headers?.Authorization;
    // A late response from an old session must not close a newly opened session.
    if (
      status === 401 &&
      requestToken &&
      requestToken === `Bearer ${getToken()}`
    ) {
      removeToken();
      window.dispatchEvent(new Event("session-expired"));
      const { pathname, search, hash } = window.location;
      if (pathname !== "/login" && pathname !== "/register") {
        navigateTo("/login", {
          replace: true,
          state: { from: pathname + search + hash },
        });
      }
    }
    let data = error.response?.data;
    if (data instanceof Blob)
      data = await data
        .text()
        .then((text) => JSON.parse(text))
        .catch(() => null);
    const details = data?.error?.details;
    const normalized = new Error(
      Array.isArray(details)
        ? details.join(". ")
        : data?.error?.message ||
            data?.message ||
            "No se pudo completar la solicitud.",
    );
    normalized.status = status;
    normalized.details = details;
    return Promise.reject(normalized);
  },
);

export default axiosClient;
