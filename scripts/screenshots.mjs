// Screenshot the built showcase (npm run build:showcase first).
// Usage: node scripts/screenshots.mjs <out-dir> [route ...]   e.g. / /docs/buttons/
// Light + dark (prefers-color-scheme), desktop 1440 and phone 390.
import { createServer } from "node:http"
import { readFile } from "node:fs/promises"
import { extname, join } from "node:path"
import { fileURLToPath } from "node:url"
import { chromium } from "playwright-core"

const distDir = fileURLToPath(new URL("../showcase/dist", import.meta.url))
const [outDir = "screenshots", ...routes] = process.argv.slice(2)
const types = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".woff2": "font/woff2",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webmanifest": "application/manifest+json",
  ".xml": "application/xml",
  ".txt": "text/plain",
}

async function resolveStaticFile(pathname) {
  const clean = pathname.split("?")[0]
  if (clean === "/") return join(distDir, "index.html")
  if (clean.endsWith("/")) return join(distDir, clean, "index.html")
  if (!extname(clean)) return join(distDir, clean, "index.html")
  return join(distDir, clean)
}

const server = createServer(async (request, response) => {
  const filePath = await resolveStaticFile(request.url ?? "/")
  try {
    const body = await readFile(filePath)
    response.writeHead(200, { "content-type": types[extname(filePath)] ?? "application/octet-stream" })
    response.end(body)
  } catch {
    response.writeHead(404).end()
  }
})
await new Promise((resolve) => server.listen(0, resolve))
const base = `http://localhost:${server.address().port}`

const browser = await chromium.launch()
const errors = []
const viewports = [
  { name: "desktop", width: 1440, height: 1000 },
  { name: "phone", width: 390, height: 844 },
]
for (const viewport of viewports) {
  for (const colorScheme of ["light", "dark"]) {
    const page = await browser.newPage({ viewport, colorScheme })
    page.on("pageerror", (error) => errors.push(`${viewport.name}: ${error.message}`))
    page.on("console", (message) => message.type() === "error" && errors.push(`${viewport.name}: ${message.text()}`))
    for (const route of routes.length ? routes : ["/"]) {
      const target = route.startsWith("/") ? `${base}${route}` : `${base}/${route}`
      await page.goto(target)
      await page.evaluate(() => document.fonts.ready)
      await page.waitForTimeout(300)
      await page.screenshot({ path: join(outDir, `${route.replace(/\W+/g, "-").replace(/^-|-$/g, "") || "home"}-${viewport.name}-${colorScheme}.png`), fullPage: false })
    }
    await page.close()
  }
}
await browser.close()
server.close()
if (errors.length) {
  console.error(errors.join("\n"))
  process.exit(1)
}
console.log("ok")
