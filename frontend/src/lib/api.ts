import axios from "axios";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api",
  timeout: 12000
});

api.interceptors.request.use((configuration) => {
  if (typeof window !== "undefined") {
    const jeton = localStorage.getItem("access_token");
    if (jeton) configuration.headers.Authorization = `Bearer ${jeton}`;
  }
  return configuration;
});

