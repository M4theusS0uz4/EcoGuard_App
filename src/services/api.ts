import axios from "axios";
import { authService } from "../services/auth";
import { config } from "../config/config";

const api = axios.create({
  baseURL: config.back_end_URL,
});

api.interceptors.request.use(async (config) => {
  const token = await authService.getToken();
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
