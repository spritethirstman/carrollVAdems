import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: "./",
  server: {
    host: "localhost",
    port: 5173,
    strictPort: true,
    origin: "http://localhost:5173",
    cors: {
      origin: "http://ccvadems.local"
    }
  },
  build: {
    manifest: true,
    outDir: "../dist",
    emptyOutDir: true
  }
});
