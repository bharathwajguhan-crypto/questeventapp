import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  build: {
    rollupOptions: {
      input: ["index.html", "login.html", "dashboard.html", "levels.html", "subevents.html", "judging.html", "admin.html"]
    }
  }
});
