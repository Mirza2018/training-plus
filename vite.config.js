import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
  allowedHosts: ['dashboard.trainingplus.app', 'localhost'],
    port: 5174, // Specify the port you want to use
  },
});
