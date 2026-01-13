import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    allowedHosts: ["dashboard.trainingplus.app", "localhost"],
    port: 3000, // Specify the port you want to use
  },
});
