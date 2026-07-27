import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

export default defineConfig({
  resolve: {
    alias: { "@demo-player": __dirname },
  },
  plugins: [react()],
})
