import { HeaderBar } from "@/components/header-bar"
import { withBase } from "@/lib/base-path"
import { appUrl, DEFAULT_LOCALE, languageLinks, localePath, pageHref, pricingHref, type AlternatePath, type Locale, type PartialPage, type TranslatedPage } from "@/lib/i18n"
import { getMessages } from "@/lib/messages"

type HeaderProps = {
  locale?: Locale
  // The page being shown, when it exists in every language; the picker then links to its translations.
  page?: TranslatedPage
  // For pages generated per slug, the same page in each language.
  alternatePath?: AlternatePath
  // For pages that exist in some languages only.
  partial?: PartialPage
}

export function Header({ locale = DEFAULT_LOCALE, page, alternatePath, partial }: HeaderProps) {
  const m = getMessages(locale)
  const t = m.header
  const home = (hash: string) => pageHref(locale, "home", hash)

  return (
    <HeaderBar
      locale={locale}
      homeHref={pageHref(locale, "home")}
      nav={[
        { href: home("#na-pratica"), label: t.nav.practice },
        { href: home("#networks"), label: t.nav.integrations },
        { href: withBase(localePath(locale, "/toolkits")), label: m.footer.toolkits },
        { href: home("#clientes"), label: t.nav.clients },
        { href: home("#ia"), label: t.nav.ai },
        { href: pricingHref(locale), label: t.nav.pricing },
        { href: "https://developers.reportei.com/connect", label: t.nav.docs },
      ]}
      login={{ href: appUrl(locale, "/login"), label: t.login }}
      signup={{ href: appUrl(locale, "/signup"), label: t.signup }}
      menuLabels={{ open: t.openMenu, close: t.closeMenu }}
      languageLabel={m.language.label}
      languageLinks={languageLinks(page, alternatePath, partial)}
    />
  )
}

export default Header
