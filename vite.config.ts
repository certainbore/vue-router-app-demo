import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  plugins: [vue()],
  resolve: { dedupe: ["vue", "vue-router", "@capacitor/core"] },
  server: { host: "127.0.0.1" },
});
