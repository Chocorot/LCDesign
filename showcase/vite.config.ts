import { readFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import { seoPlugin } from "./seo-plugin.ts"

// The showcase uses the package straight from ../src, the same files an app
// gets from npm, so a broken export shows up here first.
const packageSource = fileURLToPath(new URL("../src", import.meta.url))
// The site shows the package version, read from the root package.json at build time.
const packageJson: { version: string } = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"))

export default defineConfig({
  base: "/",
  plugins: [react(), seoPlugin(packageJson.version)],
  define: { __LCDESIGN_VERSION__: JSON.stringify(packageJson.version) },
  resolve: {
    alias: [
      { find: /^@chocorot\/lcdesign\/lcd\.css$/, replacement: `${packageSource}/styles/lcd.css` },
      { find: /^@chocorot\/lcdesign$/, replacement: `${packageSource}/index.ts` },
    ],
    dedupe: ["react", "react-dom", "radix-ui"],
  },
  server: {
    host: true, // Listens on all local network interfaces (0.0.0.0)
    port: 5173, // Optional: specify a fixed port
  },
})
