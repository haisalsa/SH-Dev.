import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(async (config) => {
  const method = config.method?.toLowerCase();

  const protectedMethods = ["post", "put", "patch", "delete"];

  const excludedEndpoints = ["/auth/login", "/auth/logout", "/contactmessages"];

  const excluded = excludedEndpoints.includes(config.url) && method === "post";

  if (protectedMethods.includes(method) && !excluded) {
    const response = await api.get("/auth/csrf");

    config.headers["X-CSRF-TOKEN"] = response.data.token;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const url = error.config?.url;

    const excludedEndpoints = ["/auth/login", "/auth/me", "/auth/logout"];

    if (status === 401 && !excludedEndpoints.includes(url)) {
      window.dispatchEvent(new Event("auth:expired"));
    }

    return Promise.reject(error);
  },
);

export default api;
