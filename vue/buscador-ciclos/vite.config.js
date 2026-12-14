import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

// base "./" para que funcione dentro de la carpeta /vue/ de GitHub Pages
// y outDir a dist/vue de la web (se ejecuta después de Gulp)
export default defineConfig({
    plugins: [vue()],
    base: "./",
    build: {
        outDir: fileURLToPath(new URL("../../dist/vue", import.meta.url)),
        emptyOutDir: true
    }
});
