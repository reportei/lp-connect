import type { MetadataRoute } from "next"
import { ALTERNATIVE_PAGES } from "@/lib/alternativas"
import { GUIDES } from "@/lib/guias"
import { LOCALES, PARTIAL_PAGES, TRANSLATED_PAGES, indexedLocales, localePath, pagePath, partialPageForSlug, partialPagePath, type PartialPage, type TranslatedPage } from "@/lib/i18n"
import { FEATURE_AREAS, PUBLISHED_CAPABILITIES, areaPath, capabilityPath } from "@/lib/features"
import { PLATFORM_PAGES } from "@/lib/plataformas"
import { toolkitsHubPath } from "@/lib/toolkits"
import { absoluteUrl, languageAlternates, partialAlternates } from "@/lib/seo"

export const dynamic = "force-static"

// Date of the last content change in the partial pages. Move it when one of them changes.
const PARTIAL_PAGES_UPDATED = "2026-12-01"

// Only pages written for people go here. On 03/12/2026 Google applied a manual action to all of reportei.com for
// thin content; the toolkit, tool and LLM model pages were removed (the Worker answers 410) and the pages that stay
// online for visitors only (translations of the capability pages, the translated integration lists, the area hubs
// and the toolkits hub in Spanish and French) are noindex.
export default function sitemap(): MetadataRoute.Sitemap {
  // Every indexed language version of a translated page is listed, each carrying the alternates of the indexed
  // versions. The noindex ones (indexedLocales) stay out, and a page indexed in one language only has no alternates.
  const translated = (Object.keys(TRANSLATED_PAGES) as TranslatedPage[]).flatMap((page) => {
    const locales = indexedLocales(page)
    return locales.map((locale) => ({
      url: absoluteUrl(pagePath(locale, page)),
      changeFrequency: "monthly" as const,
      priority: page === "home" ? 1 : 0.7,
      ...(locales.length > 1 ? { alternates: { languages: languageAlternates(page, locales) } } : {}),
    }))
  })

  // Comparisons with an English version are listed with the partial pages below.
  const portugueseOnly = [
    "/clientes/leadster",
    ...PLATFORM_PAGES.map((page) => `/${page.slug}`),
    ...ALTERNATIVE_PAGES.filter((page) => !partialPageForSlug(page.slug)).map((page) => `/${page.slug}`),
    "/guias",
    ...GUIDES.map((guide) => `/guias/${guide.slug}`),
  ].map((path) => ({ url: absoluteUrl(path), changeFrequency: "monthly" as const, priority: 0.7 }))

  // Pages that exist in some languages only: the price page and the English comparisons.
  const partial = (Object.keys(PARTIAL_PAGES) as PartialPage[]).flatMap((page) =>
    LOCALES.flatMap((locale) => {
      const path = partialPagePath(locale, page)
      if (!path) return []
      return [
        {
          url: absoluteUrl(path),
          lastModified: PARTIAL_PAGES_UPDATED,
          changeFrequency: "monthly" as const,
          priority: page === "pricing" ? 0.9 : 0.7,
          alternates: { languages: partialAlternates(page) },
        },
      ]
    }),
  )

  // Area hubs (/posts, /ads, /metrics, /llm) and the toolkits hub are indexed in Portuguese and English.
  const hubs = [
    ...FEATURE_AREAS.map((area) => ({ path: areaPath(area), locales: indexedLocales("featureHubs") })),
    { path: toolkitsHubPath(), locales: indexedLocales("toolkits") },
  ].flatMap(({ path, locales }) =>
    locales.map((locale) => ({
      url: absoluteUrl(localePath(locale, path)),
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: { languages: languageAlternates(() => path, locales) },
    })),
  )

  // Capability pages are indexed in Portuguese only: the other languages are noindex.
  const capabilities = PUBLISHED_CAPABILITIES.map((capability) => ({
    url: absoluteUrl(capabilityPath(capability)),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }))

  return [...translated, ...partial, ...portugueseOnly, ...hubs, ...capabilities]
}
