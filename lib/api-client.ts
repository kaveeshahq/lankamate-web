import axios, {
  AxiosError,
  type AxiosRequestConfig,
  type InternalAxiosRequestConfig,
} from "axios";
import { useAuthStore } from "@/store/auth-store";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
});

apiClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

const refreshClient = axios.create({ baseURL: BASE_URL });

let isRefreshing = false;
let waiters: Array<(token: string | null) => void> = [];

function notifyWaiters(token: string | null) {
  waiters.forEach((resolve) => resolve(token));
  waiters = [];
}

async function refreshAccessToken(): Promise<string | null> {
  const { refreshToken, setAuth, clear } = useAuthStore.getState();
  if (!refreshToken) {
    clear();
    return null;
  }

  try {
    const { data } = await refreshClient.post("/auth/refresh", { refreshToken });
    const payload = data.data;
    setAuth({
      accessToken: payload.accessToken,
      refreshToken: payload.refreshToken,
      user: payload.user,
    });
    return payload.accessToken as string;
  } catch {
    clear();
    return null;
  }
}

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const original = error.config as
      | (InternalAxiosRequestConfig & { _retry?: boolean })
      | undefined;
    const status = error.response?.status;

    const isAuthError = status === 401 || status === 403;
    const isRetryable =
      original &&
      !original._retry &&
      !original.url?.includes("/auth/");

    if (isAuthError && isRetryable) {
      original._retry = true;

      if (isRefreshing) {
        const newToken = await new Promise<string | null>((resolve) =>
          waiters.push(resolve),
        );
        if (!newToken) return Promise.reject(error);
        original.headers.Authorization = `Bearer ${newToken}`;
        return apiClient(original as AxiosRequestConfig);
      }

      isRefreshing = true;
      const newToken = await refreshAccessToken();
      isRefreshing = false;
      notifyWaiters(newToken);

      if (!newToken) {
        return Promise.reject(error);
      }

      original.headers.Authorization = `Bearer ${newToken}`;
      return apiClient(original as AxiosRequestConfig);
    }

    return Promise.reject(error);
  },
);