import { HeaderBar } from "@/components/header-bar"
import { appUrl, DEFAULT_LOCALE, languageLinks, pageHref, pricingHref, type Locale, type LocalePaths, type SitePage } from "@/lib/i18n"
import { docsUrl } from "@/lib/links"
import { getMessages } from "@/lib/messages"

type HeaderProps = {
  locale?: Locale
  // The page being shown, when it has versions in other languages: the picker then links to them, and to the home
  // of the languages it does not exist in.
  page?: SitePage | LocalePaths
}

export function Header({ locale = DEFAULT_LOCALE, page }: HeaderProps) {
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
        { href: pageHref(locale, "toolkits"), label: m.footer.toolkits },
        { href: home("#clientes"), label: t.nav.clients },
        { href: home("#ia"), label: t.nav.ai },
        { href: pricingHref(locale), label: t.nav.pricing },
        { href: docsUrl(locale), label: t.nav.docs },
      ]}
      login={{ href: appUrl(locale, "/login"), label: t.login }}
      signup={{ href: appUrl(locale, "/signup"), label: t.signup }}
      menuLabels={{ open: t.openMenu, close: t.closeMenu }}
      languageLabel={m.language.label}
      languageLinks={languageLinks(page)}
    />
  )
}

export default Header
