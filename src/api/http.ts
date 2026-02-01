import axios from "axios";

const axiosConfig = {
  headers: { Accept: "application/json" },
  withCredentials: true,
  withXSRFToken: true,
};

export const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  ...axiosConfig,
});

export const api = axios.create({
  baseURL: `${import.meta.env.VITE_API_BASE_URL}/api`,
  ...axiosConfig,
});