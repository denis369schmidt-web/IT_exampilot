import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // Für GitHub Pages: Pfad des Repos, z. B. /IT_exampilot/ (lokal: /)
  base: process.env.VITE_BASE_PATH || "/",
  plugins: [react()]
});
