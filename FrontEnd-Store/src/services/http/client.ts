import axios from "axios";

const baseURL = import.meta.env.VITE_API_URL?.trim();

export const publicApiClient = axios.create({
  baseURL: baseURL || undefined,
  timeout: 20000,
  headers: { "Content-Type": "application/json" },
});
