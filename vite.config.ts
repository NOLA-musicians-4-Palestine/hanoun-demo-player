import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

export default defineConfig({
  // Served from a repo subpath on GitHub Pages. Set back to "/" once the site
  // moves to its own domain; asset() picks the change up automatically.
  base: "/hanoun-demo-player/",
  resolve: {
    alias: { "@demo-player": __dirname },
  },
  plugins: [react()],
})
