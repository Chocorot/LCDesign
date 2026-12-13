import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import type { Plugin } from "vite"
import { docPages, groupOrder } from "./src/catalog.ts"
import type { DocPage } from "./src/catalog.ts"
import { GITHUB_URL, HOME_DESCRIPTION, NPM_URL, SITE_NAME, SITE_URL, docPageSeo, homeSeo } from "./src/seo.ts"
import type { PageSeo } from "./src/seo.ts"

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
}

function escapeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replaceAll("<", "\\u003c")
}

function replaceTag(html: string, pattern: RegExp, replacement: string): string {
  return html.replace(pattern, () => replacement)
}

function applySeoToHtml(template: string, seo: PageSeo, noscriptHtml: string, robots = "index, follow"): string {
  const title = escapeHtml(seo.title)
  const description = escapeHtml(seo.description)
  const canonicalUrl = escapeHtml(seo.canonicalUrl)

  let html = template
  html = replaceTag(html, /<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
  html = replaceTag(html, /<meta\s+name="description"[\s\S]*?\/>/, `<meta name="description" content="${description}" />`)
  html = replaceTag(html, /<meta\s+name="robots"[\s\S]*?\/>/, `<meta name="robots" content="${robots}" />`)
  html = replaceTag(html, /<link\s+rel="canonical"[\s\S]*?\/>/, `<link rel="canonical" href="${canonicalUrl}" />`)
  html = replaceTag(html, /<meta\s+property="og:type"[\s\S]*?\/>/, `<meta property="og:type" content="${seo.ogType}" />`)
  html = replaceTag(html, /<meta\s+property="og:title"[\s\S]*?\/>/, `<meta property="og:title" content="${title}" />`)
  html = replaceTag(html, /<meta\s+property="og:description"[\s\S]*?\/>/, `<meta property="og:description" content="${description}" />`)
  html = replaceTag(html, /<meta\s+property="og:url"[\s\S]*?\/>/, `<meta property="og:url" content="${canonicalUrl}" />`)
  html = replaceTag(html, /<meta\s+name="twitter:title"[\s\S]*?\/>/, `<meta name="twitter:title" content="${title}" />`)
  html = replaceTag(html, /<meta\s+name="twitter:description"[\s\S]*?\/>/, `<meta name="twitter:description" content="${description}" />`)
  html = replaceTag(
    html,
    /<script\s+id="lcd-jsonld"\s+type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script id="lcd-jsonld" type="application/ld+json">${escapeJsonLd(seo.jsonLd)}</script>`,
  )
  html = html.replace("<!--noscript-fallback-->", () => noscriptHtml)
  return html
}

function docLinksHtml(): string {
  return groupOrder
    .map((group) => {
      const items = docPages
        .filter((page) => page.group === group)
        .map((page) => `<li><a href="/docs/${page.id}/">${escapeHtml(page.title)}</a> — ${escapeHtml(page.description)}</li>`)
        .join("")
      return `<section><h2>${escapeHtml(group)}</h2><ul>${items}</ul></section>`
    })
    .join("")
}

function homeNoscriptHtml(): string {
  return `<noscript><main><h1>${SITE_NAME}: A UI kit that looks like an LCD</h1><p>${escapeHtml(HOME_DESCRIPTION)}</p><pre>npm i @chocorot/lcdesign radix-ui</pre><nav aria-label="Documentation">${docLinksHtml()}</nav></main></noscript>`
}

function docNoscriptHtml(page: DocPage): string {
  const tags = page.tags.length > 0 ? `<p>Tags: ${escapeHtml(page.tags.join(", "))}</p>` : ""
  const note = page.note ? `<p>Note: ${escapeHtml(page.note)}</p>` : ""
  return `<noscript><main><p><a href="/">Home</a> / <a href="/docs/install/">Docs</a> / ${escapeHtml(page.group)}</p><h1>${escapeHtml(page.title)} — ${SITE_NAME}</h1><p>${escapeHtml(page.description)}</p>${tags}${note}<nav aria-label="All components">${docLinksHtml()}</nav></main></noscript>`
}

function buildRobotsTxt(): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
}

function buildSitemapXml(lastMod: string): string {
  const urls = [
    { loc: `${SITE_URL}/`, priority: "1.0" },
    ...docPages.map((page) => ({ loc: `${SITE_URL}/docs/${page.id}/`, priority: page.id === "install" ? "0.9" : "0.8" })),
  ]
  const entries = urls
    .map(
      ({ loc, priority }) =>
        `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastMod}</lastmod>\n    <priority>${priority}</priority>\n  </url>`,
    )
    .join("\n")
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`
}

function buildLlmsTxt(version: string): string {
  const sections = groupOrder
    .map((group) => {
      const lines = docPages
        .filter((page) => page.group === group)
        .map((page) => `- [${page.title}](${SITE_URL}/docs/${page.id}/): ${page.description}`)
        .join("\n")
      return `## ${group}\n${lines}`
    })
    .join("\n\n")

  return [
    `# ${SITE_NAME} (@chocorot/lcdesign v${version})`,
    "",
    `> ${HOME_DESCRIPTION}`,
    "",
    `- Website: ${SITE_URL}/`,
    `- GitHub: ${GITHUB_URL}`,
    `- npm: ${NPM_URL}`,
    `- Install: \`npm i @chocorot/lcdesign radix-ui\` (React 19)`,
    "",
    sections,
    "",
  ].join("\n")
}

function writeFileEnsuringDir(filePath: string, content: string): void {
  mkdirSync(dirname(filePath), { recursive: true })
  writeFileSync(filePath, content, "utf8")
}

/**
 * Generates static crawlable HTML for every docs page, plus sitemap.xml,
 * robots.txt, llms.txt and 404.html into the built showcase output.
 */
export function seoPlugin(version: string): Plugin {
  let outDir = ""

  return {
    name: "lcdesign-seo",
    configResolved(config) {
      outDir = join(config.root, config.build.outDir)
    },
    transformIndexHtml(html) {
      return applySeoToHtml(html, homeSeo(version), homeNoscriptHtml())
    },
    closeBundle() {
      if (!outDir) return
      const indexPath = join(outDir, "index.html")
      let builtIndex: string
      try {
        builtIndex = readFileSync(indexPath, "utf8")
      } catch {
        return
      }

      // Restore placeholder in the template copy before generating each route.
      const template = builtIndex.replace(/<noscript>[\s\S]*?<\/noscript>/, "<!--noscript-fallback-->")
      const today = new Date().toISOString().slice(0, 10)

      for (const page of docPages) {
        const pageHtml = applySeoToHtml(template, docPageSeo(page), docNoscriptHtml(page))
        writeFileEnsuringDir(join(outDir, "docs", page.id, "index.html"), pageHtml)
      }

      // /docs/ serves the first docs page (Install) with canonical pointing to /docs/install/.
      const firstPage = docPages[0]
      writeFileEnsuringDir(
        join(outDir, "docs", "index.html"),
        applySeoToHtml(template, docPageSeo(firstPage), docNoscriptHtml(firstPage)),
      )

      // GitHub Pages SPA fallback for unknown paths (kept out of search indexes).
      writeFileEnsuringDir(join(outDir, "404.html"), applySeoToHtml(template, homeSeo(version), homeNoscriptHtml(), "noindex, follow"))

      writeFileEnsuringDir(join(outDir, "robots.txt"), buildRobotsTxt())
      writeFileEnsuringDir(join(outDir, "sitemap.xml"), buildSitemapXml(today))
      writeFileEnsuringDir(join(outDir, "llms.txt"), buildLlmsTxt(version))
    },
  }
}
