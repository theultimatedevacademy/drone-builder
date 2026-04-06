import { defineConfig } from "vite";
import path from "path";

export default defineConfig({
  root: path.resolve(__dirname, "renderer"),

  build: {
    outDir: path.resolve(__dirname, ".vite/renderer"),
  },

  resolve: {
    alias: {
      "@core": path.resolve(__dirname, "core"),
      "@renderer": path.resolve(__dirname, "renderer"),
    },
  },
});
