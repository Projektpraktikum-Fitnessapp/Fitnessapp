import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// In local dev (npm run dev) API calls are proxied to the backend.
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": "http://localhost:8000",
    },
  },
});
