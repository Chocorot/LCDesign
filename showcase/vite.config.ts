import { fileURLToPath } from "node:url"
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

// The showcase uses the package straight from ../src, the same files an app
// gets from npm, so a broken export shows up here first.
const packageSource = fileURLToPath(new URL("../src", import.meta.url))

export default defineConfig({
  base: "./",
  plugins: [react()],
  resolve: {
    alias: [
      { find: /^@chocorot\/lcdesign\/lcd\.css$/, replacement: `${packageSource}/styles/lcd.css` },
      { find: /^@chocorot\/lcdesign$/, replacement: `${packageSource}/index.ts` },
    ],
    dedupe: ["react", "react-dom", "radix-ui"],
  },
})
