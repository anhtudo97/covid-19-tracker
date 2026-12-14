import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  server: { port: 3000, open: true },
  build: {
    outDir: "build",
    rollupOptions: {
      // React changes rarely, so a separate file stays cached between releases
      output: { manualChunks: { react: ["react", "react-dom"] } },
    },
  },
});
