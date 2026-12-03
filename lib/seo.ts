import type { Metadata } from "next"
import { DEFAULT_LOCALE, LOCALE_INFO, pageLocales, pagePath, type Locale, type LocalePaths, type SitePage } from "@/lib/i18n"

// Public address of the LP. The pages live under reportei.com to inherit the domain's authority.
export const SITE_URL = "https://reportei.com/connect"
export const SITE_NAME = "Reportei Connect"
export const SIGNUP_URL = "https://app.connect.reportei.com/signup"
// One image per language, with the headline in that language. Bump `v` when an image changes, so X and other crawlers fetch it again.
export function ogImageBase(locale: Locale = DEFAULT_LOCALE) {
  const file = locale === DEFAULT_LOCALE ? "og.png?v=3" : `og-${locale}.png?v=2`
  return { url: `${SITE_URL}/${file}`, width: 1200, height: 630 }
}
const OG_IMAGE_ALT = "Reportei Connect: métricas e ações nos apps dos seus clientes em uma API"

export function absoluteUrl(path: string) {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`
}

// hreflang between the versions of a page, which all exist and are indexed (see PAGES in lib/i18n.ts). A page with a
// single version announces none. x-default sends visitors whose language is none of ours to the English version, or
// to the Portuguese one when there is no English version.
export function languageAlternates(page: SitePage | LocalePaths) {
  const locales = pageLocales(page)
  if (locales.length < 2) return undefined
  const languages: Record<string, string> = {}
  for (const locale of locales) languages[LOCALE_INFO[locale].hreflang] = absoluteUrl(pagePath(locale, page)!)
  languages["x-default"] = absoluteUrl(pagePath(locales.includes("en") ? "en" : DEFAULT_LOCALE, page)!)
  return languages
}

// Next replaces openGraph and twitter wholesale when a page sets them, so every page builds all three here.
// URLs are absolute: resolving "/x" against a metadataBase that has a path would drop the /connect segment.
// `canonical` sends search engines to another address when that one is the official copy of the page.
export function pageMetadata({
  title,
  description,
  path,
  locale = DEFAULT_LOCALE,
  page,
  imageAlt,
  canonical,
}: {
  title: string
  description: string
  path: string
  locale?: Locale
  // Set on pages that have versions in other languages (see PAGES), so they announce them.
  page?: SitePage | LocalePaths
  imageAlt?: string
  canonical?: string
}): Metadata {
  const url = canonical ?? absoluteUrl(path)
  const image = { ...ogImageBase(locale), alt: imageAlt ?? OG_IMAGE_ALT }
  const languages = page ? languageAlternates(page) : undefined
  return {
    title,
    description,
    alternates: {
      canonical: url,
      ...(languages ? { languages } : {}),
    },
    openGraph: {
      type: "website",
      locale: LOCALE_INFO[locale].og,
      ...(languages
        ? { alternateLocale: pageLocales(page!).filter((other) => other !== locale).map((other) => LOCALE_INFO[other].og) }
        : {}),
      siteName: SITE_NAME,
      url,
      title,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  }
}
