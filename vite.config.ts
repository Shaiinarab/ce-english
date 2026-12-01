import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
export default defineConfig({ base: "/ce-english/", plugins: [tailwindcss()] });
