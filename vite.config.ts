import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// A static site: Markdown in content/ is bundled at build time, and
// public/_redirects sends every path to index.html for client routing.
export default defineConfig({
    plugins: [react(), tailwindcss()],
});
