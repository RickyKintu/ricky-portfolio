import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

// https://vitejs.dev/config/
export default defineConfig({
  base: "/ricky-portfolio/",
  define: {
    __BUILD_ID__: JSON.stringify(Date.now().toString()),
  },
  plugins: [vue()],
});
