import type { DocPage } from "./catalog"

export const SITE_URL = "https://lcdesign.chocorot.net"
export const SITE_NAME = "LCDesign"
export const AUTHOR_NAME = "Chocorot"
export const AUTHOR_URL = "https://www.chocorot.net"
export const GITHUB_URL = "https://github.com/Chocorot/LCDesign"
export const NPM_URL = "https://www.npmjs.com/package/@chocorot/lcdesign"
export const OG_IMAGE_URL = `${SITE_URL}/og-image.png`
export const OG_IMAGE_ALT = "LCDesign: A React UI kit that looks like an LCD, with two-colour themes and pixel-grid components."

export const HOME_TITLE = "LCDesign — STN LCD & 1-Bit Mac UI Kit for React"
export const HOME_DESCRIPTION =
  "A React 19 UI kit styled like an STN LCD panel and classic 1-bit Mac: two-colour themes, a real pixel grid, Monocraft type, and 35+ accessible components."

export interface PageSeo {
  title: string
  description: string
  canonicalUrl: string
  ogType: "website" | "article"
  jsonLd: Record<string, unknown>
}

export function homeSeo(version: string): PageSeo {
  return {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    canonicalUrl: `${SITE_URL}/`,
    ogType: "website",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          name: SITE_NAME,
          url: `${SITE_URL}/`,
          description: HOME_DESCRIPTION,
          author: { "@type": "Person", name: AUTHOR_NAME, url: AUTHOR_URL },
        },
        {
          "@type": "SoftwareSourceCode",
          name: "@chocorot/lcdesign",
          alternateName: SITE_NAME,
          description: HOME_DESCRIPTION,
          url: `${SITE_URL}/`,
          codeRepository: GITHUB_URL,
          downloadUrl: NPM_URL,
          programmingLanguage: ["TypeScript", "CSS"],
          runtimePlatform: "React 19",
          license: "https://opensource.org/licenses/MIT",
          version,
          author: { "@type": "Person", name: AUTHOR_NAME, url: AUTHOR_URL },
        },
      ],
    },
  }
}

export function docPageSeo(page: DocPage): PageSeo {
  const canonicalUrl = `${SITE_URL}/docs/${page.id}/`
  const description = `${page.description} Live preview, code and props for LCDesign's ${page.title} (${page.group}) in React.`
  return {
    title: `${page.title} — LCDesign Docs`,
    description,
    canonicalUrl,
    ogType: "article",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "TechArticle",
          headline: `${page.title} — LCDesign`,
          description,
          url: canonicalUrl,
          image: OG_IMAGE_URL,
          author: { "@type": "Person", name: AUTHOR_NAME, url: AUTHOR_URL },
          isPartOf: { "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/` },
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Docs", item: `${SITE_URL}/docs/install/` },
            { "@type": "ListItem", position: 3, name: page.title, item: canonicalUrl },
          ],
        },
      ],
    },
  }
}

function setMeta(selector: string, content: string): void {
  const element = document.head.querySelector<HTMLMetaElement>(selector)
  if (element) element.content = content
}

/** Keep document <head> tags in sync during client-side navigation. */
export function applyDocumentSeo(seo: PageSeo): void {
  document.title = seo.title
  setMeta('meta[name="description"]', seo.description)
  setMeta('meta[property="og:title"]', seo.title)
  setMeta('meta[property="og:description"]', seo.description)
  setMeta('meta[property="og:type"]', seo.ogType)
  setMeta('meta[property="og:url"]', seo.canonicalUrl)
  setMeta('meta[name="twitter:title"]', seo.title)
  setMeta('meta[name="twitter:description"]', seo.description)

  const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (canonical) canonical.href = seo.canonicalUrl

  const jsonLdScript = document.getElementById("lcd-jsonld")
  if (jsonLdScript) jsonLdScript.textContent = JSON.stringify(seo.jsonLd)
}
