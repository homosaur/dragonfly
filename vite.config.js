import { defineConfig } from "vite";
import { svelte } from "@sveltejs/vite-plugin-svelte";

// https://vite.dev/config/
export default defineConfig({
    plugins: [svelte()],
    build: {
        cssCodeSplit: true,
        lib: {
            entry: "src/dragonfly.css",
            name: "dragonfly",
            formats: ["es"],
        }
    }
});
