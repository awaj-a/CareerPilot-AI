
import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

let refreshPromise = null;

API.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !originalRequest.url.includes("/login") &&
      !originalRequest.url.includes("/refresh")
    ) {
      originalRequest._retry = true;

      try {
        if (!refreshPromise) {
          refreshPromise = API.post("/refresh")
            .finally(() => {
              refreshPromise = null;
            });
        }

        const response = await refreshPromise;

        const newToken = response.data.access_token;

        localStorage.setItem("careerpilot_token", newToken);

        originalRequest.headers.Authorization = `Bearer ${newToken}`;

        return API(originalRequest);

      } catch (refreshError) {
        localStorage.removeItem("careerpilot_token");
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

// Attach JWT to API requests when logged in
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("careerpilot_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  if (config.data instanceof FormData) {
    delete config.headers["Content-Type"];
    delete config.headers["content-type"];
  }

  return config;
});
export const changePassword = (data) => API.post("/change-password", data);
export default API;
