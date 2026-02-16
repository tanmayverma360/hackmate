// Environment configuration
export const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const config = {
  apiUrl: API_BASE_URL,
  appName: "HackMate",
  environment: import.meta.env.MODE,
};

export default config;
