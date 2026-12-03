import type React from "react"
import { ArrowRight, CheckCircle2, Plug } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CTASection } from "@/components/cta-section"
import { JsonLd } from "@/components/platform-page"
import { withBase } from "@/lib/base-path"
import { formatNumber, indexedLocales, localePath, type AlternatePath, type Locale } from "@/lib/i18n"
import { HOME_TOOL_COUNT, TOOLKIT_COUNT } from "@/lib/catalog"
import { getMessages } from "@/lib/messages"
import { absoluteUrl, pageMetadata } from "@/lib/seo"
import {
  TOOLKIT_CATEGORIES,
  TOOLKITS,
  toolkitLogoSrc,
  toolkitsHubPath,
  type Toolkit,
} from "@/lib/toolkits"

// Locale-aware href for a path that is the same in every language.
const href = (locale: Locale, path: string) => withBase(localePath(locale, path))

export function truncate(text: string, max = 155) {
  if (text.length <= max) return text
  const cut = text.slice(0, max - 1)
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`
}

// The brand goes at the end of the title only while the whole title fits in a search result.
export function withBrand(title: string) {
  const branded = `${title} | Reportei Connect`
  return branded.length <= 60 ? branded : title
}

export function breadcrumbJsonLd(locale: Locale, items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(localePath(locale, item.path)),
    })),
  }
}

export function Breadcrumb({ locale, items }: { locale: Locale; items: { name: string; path?: string }[] }) {
  return (
    <nav aria-label={getMessages(locale).toolkits.breadcrumbLabel} className="mb-8 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
      {items.map((item, i) => (
        <span key={item.name} className="flex items-center gap-2">
          {i > 0 && <span aria-hidden="true">/</span>}
          {item.path ? (
            <a href={href(locale, item.path)} className="hover:text-foreground">
              {item.name}
            </a>
          ) : (
            <span className={i === items.length - 1 ? "text-foreground" : undefined}>{item.name}</span>
          )}
        </span>
      ))}
    </nav>
  )
}

function ToolkitLogo({ toolkit, className }: { toolkit: Toolkit; className: string }) {
  const src = toolkitLogoSrc(toolkit)
  if (!src) return <Plug className={`${className} text-muted-foreground`} aria-hidden="true" />
  return <img src={src} alt="" loading="lazy" className={`${className} object-contain`} />
}

export function Page({
  locale,
  alternatePath,
  jsonLd,
  children,
}: {
  locale: Locale
  alternatePath: AlternatePath
  jsonLd: object[]
  children: React.ReactNode
}) {
  return (
    <div className="connect-page min-h-screen">
      {jsonLd.map((data, i) => (
        <JsonLd key={i} data={data} />
      ))}
      <Header locale={locale} alternatePath={alternatePath} />
      <main>
        {children}
        <CTASection locale={locale} />
      </main>
      <Footer locale={locale} alternatePath={alternatePath} />
    </div>
  )
}

// ---------- Home block ----------

export function ToolkitsHomeSection({ locale }: { locale: Locale }) {
  const t = getMessages(locale).toolkits.home

  return (
    <section id="toolkits" className="lp-section border-t bg-muted/40">
      <div className="lp-container">
        <div className="mb-10 max-w-3xl">
          <p className="lp-eyebrow mb-3">{t.eyebrow}</p>
          <h2 className="lp-title">{t.title(TOOLKIT_COUNT)}</h2>
        </div>
        {/* Flows rather than logos: the catalog right above this section already shows the apps. */}
        <ol className="grid gap-4 md:grid-cols-3">
          {t.flows.map((flow, i) => (
            <li key={flow} className="flex gap-4 rounded-xl border bg-white p-6">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary" aria-hidden="true">
                {i + 1}
              </span>
              <p className="leading-relaxed">{flow}</p>
            </li>
          ))}
        </ol>
        <a href={href(locale, toolkitsHubPath())} className="lp-button mt-10 inline-flex items-center gap-2">
          {t.cta(TOOLKIT_COUNT)}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}

// ---------- Hub: /toolkits ----------

export function toolkitsHubMetadata(locale: Locale) {
  const t = getMessages(locale).toolkits.hub
  const locales = indexedLocales("toolkits")
  return pageMetadata({
    title: t.metaTitle(TOOLKIT_COUNT, formatNumber(locale, HOME_TOOL_COUNT)),
    description: t.metaDescription(TOOLKIT_COUNT, formatNumber(locale, HOME_TOOL_COUNT)),
    path: localePath(locale, toolkitsHubPath()),
    locale,
    page: toolkitsHubPath,
    locales,
    noindex: !locales.includes(locale),
  })
}

// The request of the hub's example: the execute call of a synced tool, with the values of the contract's own example
// (POST /tools/{tool_slug}/execute in the Connect openapi.json).
const HUB_SAMPLE = `POST /api/tools/jira_get_issue/execute
Authorization: Bearer <merchant token>
x-customer-token: <customer token>

${JSON.stringify(
  { customer_toolkit: "7c2a1d3e-5f6b-4a8c-9d0e-1f2a3b4c5d6e", arguments: { issueIdOrKey: "KEY-123", fields: "summary,status" } },
  null,
  2,
)}`

export function ToolkitsHubPage({ locale }: { locale: Locale }) {
  const t = getMessages(locale).toolkits
  // The three ways a toolkit connects. The OAuth app is registered under the toolkit's own slug.
  const authModes = [
    { label: t.auth.oauth2.label, body: t.auth.oauth2.body("{toolkit_slug}") },
    { label: t.auth.api_key.label, body: t.auth.api_key.body },
    { label: t.auth.basic.label, body: t.auth.basic.body },
  ]
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    // Named for what it lists: the synced toolkits, a part of the TOOLKIT_COUNT apps.
    name: t.hub.listName,
    numberOfItems: TOOLKITS.length,
    itemListElement: TOOLKITS.map((toolkit, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: toolkit.name,
    })),
  }

  return (
    <Page locale={locale} alternatePath={toolkitsHubPath} jsonLd={[itemList]}>
      <section className="lp-hero">
        <div className="lp-container">
          <p className="lp-eyebrow mb-4">{t.hub.eyebrow}</p>
          <h1 className="lp-title max-w-[24ch] text-[clamp(2.2rem,4vw,3.4rem)]">{t.hub.h1(TOOLKIT_COUNT)}</h1>
          <p className="lp-copy mt-6">{t.hub.copy}</p>
        </div>
      </section>

      {/* What the hub says of its own: how a toolkit works, from the connection to the call. Without it the page
          was a list of names, the kind of page Google's manual action of 03/12/2026 was about. */}
      <section className="lp-section border-t bg-muted/40">
        <div className="lp-container">
          <div className="mb-10 max-w-3xl">
            <p className="lp-eyebrow mb-3">{t.hub.howEyebrow}</p>
            <h2 className="lp-title">{t.hub.howTitle}</h2>
          </div>
          <div className="grid gap-10 lg:grid-cols-2">
            <ol className="space-y-7">
              {t.hub.steps.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary" aria-hidden="true">
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-semibold">{step.title}</h3>
                    <p className="mt-1 break-words leading-relaxed text-muted-foreground">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <figure className="min-w-0 self-start">
              <pre className="lp-code overflow-x-auto p-5 text-[13px]">{HUB_SAMPLE}</pre>
              <figcaption className="mt-3 text-sm text-muted-foreground">{t.hub.sampleCaption}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="lp-section border-t">
        <div className="lp-container grid gap-12 lg:grid-cols-2">
          <div className="min-w-0">
            <p className="lp-eyebrow mb-3">{t.hub.connectEyebrow}</p>
            <h2 className="text-2xl font-semibold tracking-tight">{t.hub.connectTitle}</h2>
            <dl className="mt-6 space-y-5">
              {authModes.map((mode) => (
                <div key={mode.label}>
                  <dt className="font-semibold">{mode.label}</dt>
                  <dd className="mt-1 break-words leading-relaxed text-muted-foreground">{mode.body}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="min-w-0">
            <p className="lp-eyebrow mb-3">{t.hub.controlEyebrow}</p>
            <h2 className="text-2xl font-semibold tracking-tight">{t.hub.controlTitle}</h2>
            <ul className="mt-6 space-y-4">
              {t.hub.control.map((item) => (
                <li key={item} className="flex gap-3">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span className="min-w-0 break-words leading-relaxed text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="lp-section border-t bg-muted/40">
        <div className="lp-container space-y-14">
          <p className="text-sm font-medium text-muted-foreground">{t.hub.stats(TOOLKIT_COUNT)}</p>
          {TOOLKIT_CATEGORIES.map((category) => {
            const items = TOOLKITS.filter((toolkit) => toolkit.category === category)
            if (!items.length) return null
            return (
              <div key={category}>
                <h2 className="mb-5 text-xl font-semibold tracking-tight">{t.categories[category]}</h2>
                <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((toolkit) => (
                    <li key={toolkit.slug}>
                      {/* Toolkits have no page of their own: thin pages on reportei.com drew a Google manual action (03/12/2026). */}
                      <div className="flex h-full items-start gap-4 rounded-lg border bg-white p-5">
                        <ToolkitLogo toolkit={toolkit} className="h-8 w-8 shrink-0" />
                        {/* Name and tool count only: the per-app taglines followed one mold (audit of 03/12/2026). */}
                        <span className="min-w-0">
                          <span className="block font-semibold">{toolkit.name}</span>
                          <span className="mt-1 block text-xs font-medium text-primary">
                            {t.hub.toolCount(toolkit.tools.length)}
                          </span>
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </section>
    </Page>
  )
}
