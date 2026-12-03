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

// The path of one page per locale (without the locale prefix). A locale that is missing has no version of the page.
export type LocalePaths = Partial<Record<Locale, string>>

// The pages that exist in more than Portuguese, or that a link from another language may point to, with the
// languages in which each one exists. Every version listed here is online and indexed: after Google's manual action
// for thin content on reportei.com (03/12/2026), the thin translations were taken offline (the Worker answers 410)
// instead of kept online with noindex. Their texts stay in lib/messages and lib/features/copy, so a page comes back
// by adding its locale here, its route file and a human review of the text.
export const PAGES = {
  home: { pt: "/", en: "/", es: "/", fr: "/" },
  integrations: { pt: "/integracoes" },
  toolkits: { pt: "/toolkits", en: "/toolkits" },
  posts: { pt: "/posts", en: "/posts" },
  ads: { pt: "/ads", en: "/ads" },
  metrics: { pt: "/metrics", en: "/metrics" },
  llm: { pt: "/llm", en: "/llm" },
  pricing: { pt: "/precos", en: "/pricing" },
  zernioAlternative: { pt: "/alternativa-zernio", en: "/zernio-alternative" },
  composioAlternative: { pt: "/alternativa-composio", en: "/composio-alternative" },
  ayrshareAlternative: { en: "/ayrshare-alternative" },
  unifiedApisGuide: { en: "/guides/unified-marketing-apis" },
} satisfies Record<string, LocalePaths>

export type SitePage = keyof typeof PAGES

// The action pages (/{area}/{slug}) exist in these languages only. Elsewhere an action is named without a link:
// sending a visitor from another language to a Portuguese action page is not a navigation we want.
export const CAPABILITY_LOCALES: readonly Locale[] = ["pt"]

const pathsOf = (page: SitePage | LocalePaths): LocalePaths => (typeof page === "string" ? PAGES[page] : page)

// The languages in which a page exists, in LOCALES order.
export function pageLocales(page: SitePage | LocalePaths): Locale[] {
  const paths = pathsOf(page)
  return LOCALES.filter((locale) => paths[locale] !== undefined)
}

// Path inside the site, without the /connect base.
export function localePath(locale: Locale, path: string) {
  if (locale === DEFAULT_LOCALE) return path
  return path === "/" ? `/${locale}` : `/${locale}${path}`
}

// Path inside the site of a page in one language, or null when it has no version there.
export function pagePath(locale: Locale, page: SitePage | LocalePaths) {
  const path = pathsOf(page)[locale]
  return path === undefined ? null : localePath(locale, path)
}

// The language a navigation link from `locale` lands in: the same one when the page exists there, else English,
// else Portuguese.
export function linkLocale(locale: Locale, page: SitePage): Locale {
  const locales = pageLocales(page)
  if (locales.includes(locale)) return locale
  return locales.includes("en") ? "en" : DEFAULT_LOCALE
}

// Root-relative href with the /connect base, for <a>: the page in the reader's language when it exists there, else
// the English version, else the Portuguese one. Every navigation link to a page of PAGES goes through here.
export function pageHref(locale: Locale, page: SitePage, hash = "") {
  return withBase(pagePath(linkLocale(locale, page), page)!) + hash
}

// The page of PAGES whose Portuguese version lives at this slug, if any.
export function pageForSlug(slug: string) {
  return (Object.keys(PAGES) as SitePage[]).find((page) => pathsOf(page).pt === `/${slug}`)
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

// Where the language picker sends each locale: the same page where it exists, else that language's home.
// `page` is a page of PAGES, or the paths of a page that is not there (an action page, in Portuguese only).
export function languageLinks(page: SitePage | LocalePaths = "home"): Record<Locale, string> {
  return Object.fromEntries(
    LOCALES.map((locale) => [locale, withBase(pagePath(locale, page) ?? pagePath(locale, "home")!)]),
  ) as Record<Locale, string>
}

// The price page where it exists, the price section of the home elsewhere.
export function pricingHref(locale: Locale) {
  const path = pagePath(locale, "pricing")
  return path ? withBase(path) : pageHref(locale, "home", "#precos")
}
