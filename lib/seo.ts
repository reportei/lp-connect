import type { Metadata } from "next"
import {
  DEFAULT_LOCALE,
  LOCALE_INFO,
  LOCALES,
  localePath,
  pagePath,
  partialPagePath,
  type AlternatePath,
  type Locale,
  type PartialPage,
  type TranslatedPage,
} from "@/lib/i18n"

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

// x-default sends visitors whose language is none of ours to the English version.
// `locales` are the indexed versions: hreflang never points to a noindex page.
export function languageAlternates(page: TranslatedPage | AlternatePath, locales: readonly Locale[] = LOCALES) {
  const path = (locale: Locale) =>
    typeof page === "function" ? localePath(locale, page(locale)) : pagePath(locale, page)
  const languages: Record<string, string> = {}
  for (const locale of locales) languages[LOCALE_INFO[locale].hreflang] = absoluteUrl(path(locale))
  languages["x-default"] = absoluteUrl(path(locales.includes("en") ? "en" : locales[0]))
  return languages
}

// hreflang of a page that exists in some languages only. x-default is the English version when there is one.
export function partialAlternates(page: PartialPage) {
  const languages: Record<string, string> = {}
  for (const locale of LOCALES) {
    const path = partialPagePath(locale, page)
    if (path) languages[LOCALE_INFO[locale].hreflang] = absoluteUrl(path)
  }
  const fallback = partialPagePath("en", page) ?? partialPagePath(DEFAULT_LOCALE, page)
  if (fallback) languages["x-default"] = absoluteUrl(fallback)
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
  locales = LOCALES,
  partial,
  imageAlt,
  canonical,
  noindex,
}: {
  title: string
  description: string
  path: string
  locale?: Locale
  // Set on pages that exist in every language, so they announce their translations.
  page?: TranslatedPage | AlternatePath
  // The languages in which `page` is indexed (see indexedLocales). Only these are announced.
  locales?: readonly Locale[]
  // Set on pages that exist in some languages only.
  partial?: PartialPage
  imageAlt?: string
  canonical?: string
  // Kept online for visitors but out of search results and of the sitemap. Such a page announces no translation.
  noindex?: boolean
}): Metadata {
  const url = canonical ?? absoluteUrl(path)
  const image = { ...ogImageBase(locale), alt: imageAlt ?? OG_IMAGE_ALT }
  // hreflang only between indexed versions, and only when there are at least two of them.
  const translated = page && !noindex && locales.length > 1 ? page : undefined
  return {
    title,
    description,
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
    alternates: {
      canonical: url,
      ...(translated
        ? { languages: languageAlternates(translated, locales) }
        : partial && !noindex
          ? { languages: partialAlternates(partial) }
          : {}),
    },
    openGraph: {
      type: "website",
      locale: LOCALE_INFO[locale].og,
      ...(translated
        ? { alternateLocale: locales.filter((other) => other !== locale).map((other) => LOCALE_INFO[other].og) }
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
