import type { MetadataRoute } from "next"
import { ALTERNATIVE_PAGES } from "@/lib/alternativas"
import { OFFER_REVIEW } from "@/lib/articles/connect-facts"
import { GUIDES } from "@/lib/guias"
import { PAGES, pageForSlug, pageLocales, pagePath, type SitePage } from "@/lib/i18n"
import { PUBLISHED_CAPABILITIES, capabilityPath } from "@/lib/features"
import { PLATFORM_PAGES } from "@/lib/plataformas"
import { absoluteUrl, languageAlternates } from "@/lib/seo"

export const dynamic = "force-static"

// Date of the last content change in the price page and the comparisons. Move it when one of them changes.
const PARTIAL_PAGES_UPDATED = "2027-01-02"
const DATED: SitePage[] = ["pricing", "zernioAlternative", "composioAlternative", "ayrshareAlternative", "unifiedApisGuide"]
const PRIORITY: Partial<Record<SitePage, number>> = { home: 1, pricing: 0.9, toolkits: 0.8, posts: 0.8, ads: 0.8, metrics: 0.8, llm: 0.8 }

// Only pages written for people go here. On 03/12/2026 Google applied a manual action to all of reportei.com for
// thin content; the pages generated in series and the thin translations were taken offline (the Worker answers 410).
// Every page that is online is indexed, except the old trial form (/teste-gratuito), which is not listed.
export default function sitemap(): MetadataRoute.Sitemap {
  // Every language version of the pages in PAGES, each carrying the alternates of the other versions. A page with a
  // single version has no alternates.
  const pages = (Object.keys(PAGES) as SitePage[]).flatMap((page) => {
    const languages = languageAlternates(page)
    return pageLocales(page).map((locale) => ({
      url: absoluteUrl(pagePath(locale, page)!),
      ...(DATED.includes(page) ? { lastModified: locale === "en" ? OFFER_REVIEW.iso : PARTIAL_PAGES_UPDATED } : {}),
      changeFrequency: "monthly" as const,
      priority: PRIORITY[page] ?? 0.7,
      ...(languages ? { alternates: { languages } } : {}),
    }))
  })

  // Pages in Portuguese only. Comparisons with an English version are listed with PAGES above.
  const portugueseOnly = [
    "/clientes/leadster",
    ...PLATFORM_PAGES.map((page) => `/${page.slug}`),
    ...ALTERNATIVE_PAGES.filter((page) => !pageForSlug(page.slug)).map((page) => `/${page.slug}`),
    "/guias",
    ...GUIDES.map((guide) => `/guias/${guide.slug}`),
  ].map((path) => ({ url: absoluteUrl(path), changeFrequency: "monthly" as const, priority: 0.7 }))

  // Action pages exist in Portuguese only (CAPABILITY_LOCALES).
  const capabilities = PUBLISHED_CAPABILITIES.map((capability) => ({
    url: absoluteUrl(capabilityPath(capability)),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }))

  return [...pages, ...portugueseOnly, ...capabilities]
}
