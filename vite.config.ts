import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Allow the platform's preview proxy in dev/preview; localhost still works by default.
  server: { allowedHosts: [".prod-runtime.all-hands.dev"] },
  preview: { allowedHosts: [".prod-runtime.all-hands.dev"] },
});
