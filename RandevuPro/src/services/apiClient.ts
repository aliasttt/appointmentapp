/**
 * API client wrapper with interceptors.
 * Stub implementation: no real network; token refresh prepared for JWT later.
 */

import axios, { AxiosInstance, InternalAxiosRequestConfig } from 'axios';

const BASE_URL = 'https://api.randevupro.example'; // Replace with real API URL

export const apiClient: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor: attach token when available (stub reads from storage in real impl)
apiClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    // TODO: read token from secure store / auth state and set Authorization header
    // const token = await getAccessToken();
    // if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: handle 401 and trigger token refresh (stub)
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      // TODO: call refreshToken(), then retry originalRequest with new token
    }
    return Promise.reject(error);
  }
);

export default apiClient;
