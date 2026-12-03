import { withBase } from "@/lib/base-path"

// Portuguese is the original and stays at the root; the others live under their own prefix.
export const LOCALES = ["pt", "en", "es", "fr"] as const
export type Locale = (typeof LOCALES)[number]
export const DEFAULT_LOCALE: Locale = "pt"

export const LOCALE_INFO: Record<Locale, { label: string; hreflang: string; og: string; app: string }> = {
  pt: { label: "Português", hreflang: "pt-BR", og: "pt_BR", app: "pt_BR" },
  en: { label: "English", hreflang: "en", og: "en_US", app: "en" },
  es: { label: "Español", hreflang: "es", og: "es_ES", app: "es" },
  fr: { label: "Français", hreflang: "fr", og: "fr_FR", app: "fr" },
}

// Order of the language picker.
export const SWITCHER_ORDER: Locale[] = ["en", "es", "fr", "pt"]

// The pages that exist in every language, each with its path per locale (without the locale prefix).
export const TRANSLATED_PAGES = {
  home: { pt: "/", en: "/", es: "/", fr: "/" },
  integrations: { pt: "/integracoes", en: "/integrations", es: "/integraciones", fr: "/integrations" },
} satisfies Record<string, Record<Locale, string>>

export type TranslatedPage = keyof typeof TRANSLATED_PAGES

// Language versions kept online for visitors but out of search results (noindex, out of the sitemap, no hreflang).
// The rule is the same for every page: a translated list whose text of its own is a couple of sentences, or whose
// cards lead only to noindex pages, stays out. Google applied a manual action to reportei.com for thin content on
// 03/12/2026. The picker still leads to them.
// - integrations: the catalog is indexed in Portuguese only.
// - toolkits: the hub explains how toolkits work; Spanish and French stay out with the rest of those languages.
// - featureHubs (/posts, /ads, /metrics, /llm): in Spanish and French every card leads to a noindex page and the
//   hub would be the only indexed page besides the home. English keeps them: it has prices, comparisons and a guide.
export type IndexedGroup = TranslatedPage | "toolkits" | "featureHubs"
const NOINDEX_VERSIONS: Partial<Record<IndexedGroup, readonly Locale[]>> = {
  integrations: ["en", "es", "fr"],
  toolkits: ["es", "fr"],
  featureHubs: ["es", "fr"],
}

// The languages in which a page is indexed. Its hreflang lists only these.
export function indexedLocales(page: IndexedGroup): Locale[] {
  const hidden = NOINDEX_VERSIONS[page] ?? []
  return LOCALES.filter((locale) => !hidden.includes(locale))
}

// Pages that exist in some languages only, each with its path per locale (without the locale prefix).
// In the other languages the picker goes to that language's home.
export const PARTIAL_PAGES = {
  pricing: { pt: "/precos", en: "/pricing" },
  zernioAlternative: { pt: "/alternativa-zernio", en: "/zernio-alternative" },
  composioAlternative: { pt: "/alternativa-composio", en: "/composio-alternative" },
  ayrshareAlternative: { en: "/ayrshare-alternative" },
  unifiedApisGuide: { en: "/guides/unified-marketing-apis" },
} satisfies Record<string, Partial<Record<Locale, string>>>

export type PartialPage = keyof typeof PARTIAL_PAGES

// Path inside the site of a partial page in one language, or null when it has no version there.
export function partialPagePath(locale: Locale, page: PartialPage) {
  const path = (PARTIAL_PAGES[page] as Partial<Record<Locale, string>>)[locale]
  return path ? localePath(locale, path) : null
}

// The partial page whose Portuguese version lives at this slug, if any.
export function partialPageForSlug(slug: string) {
  return (Object.keys(PARTIAL_PAGES) as PartialPage[]).find(
    (page) => (PARTIAL_PAGES[page] as Partial<Record<Locale, string>>).pt === `/${slug}`,
  )
}

// Path inside the site, without the /connect base.
export function localePath(locale: Locale, path: string) {
  if (locale === DEFAULT_LOCALE) return path
  return path === "/" ? `/${locale}` : `/${locale}${path}`
}

export function pagePath(locale: Locale, page: TranslatedPage) {
  return localePath(locale, TRANSLATED_PAGES[page][locale])
}

// Root-relative href with the /connect base, for <a>.
export function pageHref(locale: Locale, page: TranslatedPage, hash = "") {
  return withBase(pagePath(locale, page)) + hash
}

const APP_ORIGIN = "https://app.connect.reportei.com"

// Portuguese links carry no parameter, so they stay exactly as before.
export function appUrl(locale: Locale, path: string) {
  const url = `${APP_ORIGIN}${path}`
  if (locale === DEFAULT_LOCALE) return url
  return `${url}${url.includes("?") ? "&" : "?"}lang=${LOCALE_INFO[locale].app}`
}

// Always names the language, Portuguese included: unnamed, the app falls back to the viewer's account or session.
export function appEmbedUrl(locale: Locale, path: string) {
  return `${APP_ORIGIN}${path}?lang=${LOCALE_INFO[locale].app}`
}

export function formatNumber(locale: Locale, value: number) {
  return new Intl.NumberFormat(LOCALE_INFO[locale].hreflang).format(value)
}

// The path of one page in each locale, without the locale prefix. Used by the toolkit pages, which are
// generated per slug and keep the same path in every language.
export type AlternatePath = (locale: Locale) => string

// Where the language picker sends each locale: the same page when it is translated, else that language's home.
export function languageLinks(
  page?: TranslatedPage,
  alternatePath?: AlternatePath,
  partial?: PartialPage,
): Record<Locale, string> {
  return Object.fromEntries(
    LOCALES.map((locale) => {
      if (partial) {
        const path = partialPagePath(locale, partial)
        return [locale, path ? withBase(path) : pageHref(locale, "home")]
      }
      return [locale, alternatePath ? withBase(localePath(locale, alternatePath(locale))) : pageHref(locale, page ?? "home")]
    }),
  ) as Record<Locale, string>
}

// The price page where it exists, the price section of the home elsewhere.
export function pricingHref(locale: Locale) {
  const path = partialPagePath(locale, "pricing")
  return path ? withBase(path) : pageHref(locale, "home", "#precos")
}
