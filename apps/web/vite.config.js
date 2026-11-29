import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves this project from /aladin-ux-prd-ux-skill/
  base: "/aladin-ux-prd-ux-skill/"
});