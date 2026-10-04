import axios from "axios";
import { normalizeApiError } from "./api-error";
import { tokenStorage } from "./token-storage";

export const SESSION_INVALIDATED_EVENT = "food-order-platform:session-invalidated";

const baseURL = import.meta.env.VITE_API_BASE_URL?.replace(/\/+$/, "");

if (!baseURL) {
  throw new Error("VITE_API_BASE_URL is required. Copy .env.example to .env and configure the backend API URL.");
}

export const apiClient = axios.create({
  baseURL,
  timeout: 15_000,
  headers: { Accept: "application/json", "Content-Type": "application/json" },
});

apiClient.interceptors.request.use((config) => {
  const token = tokenStorage.get();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    const normalized = normalizeApiError(error);
    if (normalized.status === 401) {
      tokenStorage.clear();
      window.dispatchEvent(new CustomEvent(SESSION_INVALIDATED_EVENT));
    }
    return Promise.reject(normalized);
  },
);
