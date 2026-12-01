import type { MetadataRoute } from "next"
import { ALTERNATIVE_PAGES } from "@/lib/alternativas"
import { GUIDES } from "@/lib/guias"
import { LOCALES, PARTIAL_PAGES, TRANSLATED_PAGES, localePath, pagePath, partialPageForSlug, partialPagePath, type PartialPage, type TranslatedPage } from "@/lib/i18n"
import { allFeaturePaths } from "@/lib/features"
import { PLATFORM_PAGES } from "@/lib/plataformas"
import { absoluteUrl, languageAlternates, partialAlternates } from "@/lib/seo"

export const dynamic = "force-static"

// Date of the last content change in the partial pages. Move it when one of them changes.
const PARTIAL_PAGES_UPDATED = "2026-12-01"

// The toolkit pages are in their own sitemap, app/sitemap-toolkits.xml.
export default function sitemap(): MetadataRoute.Sitemap {
  // Every language version of a translated page is listed, each carrying the full set of alternates.
  const translated = (Object.keys(TRANSLATED_PAGES) as TranslatedPage[]).flatMap((page) =>
    LOCALES.map((locale) => ({
      url: absoluteUrl(pagePath(locale, page)),
      changeFrequency: "monthly" as const,
      priority: page === "home" ? 1 : 0.7,
      alternates: { languages: languageAlternates(page) },
    })),
  )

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

  // Feature pages keep the same path in every language, so each path yields one entry per locale.
  const features = allFeaturePaths().flatMap((path) =>
    LOCALES.map((locale) => ({
      url: absoluteUrl(localePath(locale, path)),
      changeFrequency: "monthly" as const,
      priority: path.split("/").length === 2 ? 0.8 : 0.6,
      alternates: { languages: languageAlternates(() => path) },
    })),
  )

  return [...translated, ...partial, ...portugueseOnly, ...features]
}
