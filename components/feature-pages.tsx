import type React from "react"
import { ArrowRight, CheckCircle2, Info, Plug } from "lucide-react"
import { FaqList, faqJsonLd } from "@/components/platform-page"
import { Breadcrumb, Page, breadcrumbJsonLd, truncate, withBrand } from "@/components/toolkit-pages"
import { withBase } from "@/lib/base-path"
import { HOME_TOOL_COUNT, NATIVE_COUNT, TOOLKIT_COUNT } from "@/lib/catalog"
import { CAPABILITY_LOCALES, appUrl, localePath, pageHref, pagePath, type Locale, type LocalePaths } from "@/lib/i18n"
import { fill } from "@/lib/fill"
import { getMessages } from "@/lib/messages"
import { platformPageForIntegration } from "@/lib/plataformas"
import { absoluteUrl, pageMetadata } from "@/lib/seo"
import {
  FEATURE_AREAS,
  LLM_MODELS,
  METRICS_INTEGRATIONS,
  PROVIDER_NAMES,
  areaCapabilities,
  areaPath,
  areaSlugs,
  capabilityCopy,
  capabilityPath,
  findCapability,
  integrationLogo,
  integrationName,
  type Capability,
  type FeatureArea,
} from "@/lib/features"

const DOCS_URL = "https://developers.reportei.com/connect"

const href = (locale: Locale, path: string) => withBase(localePath(locale, path))

// The link to an action page, or null in a language where action pages do not exist (CAPABILITY_LOCALES): there the
// action is named without a link, never sent to the Portuguese page.
function capabilityHref(locale: Locale, capability: Capability) {
  return CAPABILITY_LOCALES.includes(locale) ? href(locale, capabilityPath(capability)) : null
}

// The path of an action page in each language it exists in, for the language picker and the hreflang.
const capabilityPaths = (capability: Capability): LocalePaths =>
  Object.fromEntries(CAPABILITY_LOCALES.map((locale) => [locale, capabilityPath(capability)]))

// Area titles carry {n} where they count the native integrations, the ones with metrics.
const areaText = (text: string) => fill(text, { n: NATIVE_COUNT })

function Hero({
  locale,
  crumbs,
  eyebrow,
  h1,
  intro,
  logo,
  aside,
}: {
  locale: Locale
  crumbs: { name: string; path?: string }[]
  eyebrow?: string
  h1: string
  intro: string
  logo?: string | null
  aside?: React.ReactNode
}) {
  const t = getMessages(locale).features.capability
  return (
    <section className="lp-hero">
      <div className="lp-container">
        <Breadcrumb locale={locale} items={crumbs} />
        <div className={aside ? "grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16" : ""}>
          <div>
            {logo && <img src={logo} alt="" className="mb-8 h-12 w-12 object-contain" />}
            {eyebrow && <p className="lp-eyebrow mb-3">{eyebrow}</p>}
            <h1 className="lp-title max-w-[24ch] text-[clamp(2rem,3.6vw,3.2rem)]">{h1}</h1>
            <p className="lp-copy mt-6">{intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-5">
              <a href={appUrl(locale, "/signup")} className="lp-button">
                {t.signup}
              </a>
              <a href={DOCS_URL} className="lp-link text-sm">
                {t.docs}
              </a>
            </div>
          </div>
          {aside && <div className="min-w-0 self-start">{aside}</div>}
        </div>
      </div>
    </section>
  )
}

function Code({ children }: { children: string }) {
  // Long trees (a whole ad) scroll inside the block instead of pushing the page down.
  return <pre className="lp-code max-h-[34rem] overflow-auto p-5 text-[13px]">{children}</pre>
}

function Bullets({ items, icon = "check" }: { items: string[]; icon?: "check" | "info" }) {
  const Icon = icon === "check" ? CheckCircle2 : Info
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 leading-relaxed">
          <Icon className={`mt-1 h-4 w-4 shrink-0 ${icon === "check" ? "text-emerald-600" : "text-primary"}`} aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

// Without `href` the card is plain, not a link: an action whose page does not exist in the reader's language.
function LinkCard({ href: to, title, body, logo }: { href: string | null; title: string; body?: string; logo?: string | null }) {
  const content = (
    <>
      {logo !== undefined &&
        (logo ? (
          <img src={logo} alt="" loading="lazy" className="h-7 w-7 shrink-0 object-contain" />
        ) : (
          <Plug className="h-7 w-7 shrink-0 text-muted-foreground" aria-hidden="true" />
        ))}
      <span className="min-w-0">
        <span className="block font-semibold">{title}</span>
        {body && <span className="mt-1 line-clamp-2 block text-sm leading-relaxed text-muted-foreground">{body}</span>}
      </span>
    </>
  )
  const card = "flex h-full items-start gap-4 rounded-lg border bg-white p-5"
  return to ? (
    <a href={to} className={`${card} transition-colors hover:border-primary`}>
      {content}
    </a>
  ) : (
    <div className={card}>{content}</div>
  )
}

function OtherAreas({ locale, current }: { locale: Locale; current: FeatureArea }) {
  const m = getMessages(locale).features
  return (
    <section className="lp-section border-t">
      <div className="lp-container">
        <h2 className="mb-6 text-xl font-semibold tracking-tight">{m.hub.otherAreas}</h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURE_AREAS.filter((area) => area !== current).map((area) => (
            <li key={area}>
              <LinkCard href={pageHref(locale, area)} title={m.areas[area].name} body={areaText(m.areas[area].h1)} />
            </li>
          ))}
          <li>
            <LinkCard href={pageHref(locale, "toolkits")} title="Toolkits" body={getMessages(locale).toolkits.hub.h1(TOOLKIT_COUNT)} />
          </li>
        </ul>
      </div>
    </section>
  )
}

function capabilityTitle(locale: Locale, capability: Capability) {
  return capabilityCopy(capability.slug)![locale].title
}

// ---------- Home block ----------

const HOME_PICKS: Record<FeatureArea, string[]> = {
  posts: ["instagram-reels", "instagram-carousel", "linkedin-page-post"],
  ads: ["create-ad", "boost-post", "targeting"],
  metrics: ["compare-periods", "charts", "metrics-webhook"],
  llm: ["model-fallback", "streaming", "function-calling"],
}

// The home shows three areas and the toolkits; the LLM area stays in the footer and in the docs.
const HOME_AREAS = ["metrics", "posts", "ads"] as const

export function FeaturesHomeSection({ locale }: { locale: Locale }) {
  const messages = getMessages(locale)
  const m = messages.features
  const t = m.home
  return (
    <section id="funcionalidades" className="lp-section border-t">
      <div className="lp-container">
        <div className="mb-10 max-w-3xl">
          <p className="lp-eyebrow mb-3">{t.eyebrow}</p>
          <h2 className="lp-title">{t.title}</h2>
        </div>
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {HOME_AREAS.map((area) => (
            <li key={area} className="flex flex-col rounded-xl border bg-white p-6">
              <h3 className="text-lg font-semibold tracking-tight">
                <a href={pageHref(locale, area)} className="hover:text-primary">
                  {m.areas[area].name}
                </a>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{area === "metrics" ? t.cards.metrics(NATIVE_COUNT) : t.cards[area]}</p>
              <ul className="mt-5 hidden space-y-2 text-sm md:block">
                {HOME_PICKS[area]
                  .map((slug) => findCapability(area, slug))
                  .filter((capability): capability is Capability => Boolean(capability))
                  .map((capability) => {
                    const to = capabilityHref(locale, capability)
                    return (
                      <li key={capability.slug}>
                        {to ? (
                          <a href={to} className="lp-link">
                            {capabilityTitle(locale, capability)}
                          </a>
                        ) : (
                          capabilityTitle(locale, capability)
                        )}
                      </li>
                    )
                  })}
              </ul>
              <a href={pageHref(locale, area)} className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-primary">
                {t.seeAll(m.areas[area].name)}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </li>
          ))}
          <li className="flex flex-col rounded-xl border bg-white p-6">
            <h3 className="text-lg font-semibold tracking-tight">
              <a href={pageHref(locale, "toolkits")} className="hover:text-primary">
                {messages.toolkits.home.eyebrow}
              </a>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.cards.toolkits(HOME_TOOL_COUNT, TOOLKIT_COUNT)}</p>
            <a href={pageHref(locale, "toolkits")} className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-primary">
              {t.toolkitsCta(TOOLKIT_COUNT)}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}

// ---------- Area hub: /posts, /ads, /metrics, /llm ----------

export function areaMetadata(locale: Locale, area: FeatureArea) {
  const t = getMessages(locale).features.areas[area]
  const description = typeof t.metaDescription === "function" ? t.metaDescription(NATIVE_COUNT) : t.metaDescription
  return pageMetadata({
    title: withBrand(areaText(t.metaTitle)),
    description,
    path: pagePath(locale, area)!,
    locale,
    page: area,
  })
}

// The capability whose request illustrates each area at the top of its overview.
const AREA_SAMPLE: Record<FeatureArea, string> = {
  posts: "instagram-reels",
  ads: "create-campaign",
  metrics: "compare-periods",
  llm: "one-api-three-providers",
}

export function AreaPage({ locale, area }: { locale: Locale; area: FeatureArea }) {
  const m = getMessages(locale).features
  const t = m.areas[area]
  const capabilities = areaCapabilities(area)
  const featured = findCapability(area, AREA_SAMPLE[area])
  const featuredCopy = featured && capabilityCopy(featured.slug)
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: areaText(t.h1),
    // Action pages exist in CAPABILITY_LOCALES only: the other languages name the items without a URL.
    itemListElement: areaSlugs(area).map((slug, i) => ({
      "@type": "ListItem",
      position: i + 1,
      ...(CAPABILITY_LOCALES.includes(locale)
        ? { url: absoluteUrl(localePath(locale, `/${area}/${slug}`)) }
        : { name: capabilityCopy(slug)![locale].title }),
    })),
  }

  return (
    <Page locale={locale} page={area} jsonLd={[itemList]}>
      <Hero
        locale={locale}
        crumbs={[{ name: m.nav }, { name: t.name }]}
        eyebrow={t.name}
        h1={areaText(t.h1)}
        intro={t.intro}
        aside={
          featured &&
          featuredCopy && (
            <figure>
              <Code>{requestSample(featuredCopy.sample, isCustomerRoute(featuredCopy.sample.path))}</Code>
              <figcaption className="mt-3 text-sm text-muted-foreground">
                {m.hub.sampleCaption(featuredCopy[locale].title)}
                {capabilityHref(locale, featured) && (
                  <>
                    {" "}
                    <a href={capabilityHref(locale, featured)!} className="lp-link">
                      {m.hub.sampleLink}
                    </a>
                  </>
                )}
              </figcaption>
            </figure>
          )
        }
      />

      {area === "metrics" && (
        <section className="lp-section border-t">
          <div className="lp-container">
            <h2 className="lp-title mb-3">{m.hub.integrations}</h2>
            <p className="lp-copy mb-8">
              {m.hub.integrationsCopy}{" "}
              <a href={DOCS_URL} className="lp-link">
                {m.capability.docs}
              </a>
            </p>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {METRICS_INTEGRATIONS.map((integration) => {
                // Integrations have no page of their own. The ones with an api-* page link to it, in Portuguese
                // only: those pages exist in no other language.
                const apiPage = locale === "pt" ? platformPageForIntegration(integration.slug) : undefined
                const card = "flex h-full items-center gap-3 rounded-md border bg-white px-4 py-3 text-sm font-medium"
                const content = (
                  <>
                    <img src={integrationLogo(integration.slug) ?? ""} alt="" loading="lazy" className="h-6 w-6 shrink-0 object-contain" />
                    {integration.name}
                  </>
                )
                return (
                  <li key={integration.slug}>
                    {apiPage ? (
                      <a href={withBase(`/${apiPage.slug}`)} className={`${card} transition-colors hover:border-primary`}>
                        {content}
                      </a>
                    ) : (
                      <div className={card}>{content}</div>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        </section>
      )}

      <section className="lp-section border-t bg-muted/40">
        <div className="lp-container">
          <h2 className="lp-title mb-8">{m.hub.capabilities}</h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((capability) => {
              const copy = capabilityCopy(capability.slug)![locale]
              return (
                <li key={capability.slug}>
                  <LinkCard
                    href={capabilityHref(locale, capability)}
                    title={copy.title}
                    body={copy.tagline}
                    logo={capability.integrations[0] ? integrationLogo(capability.integrations[0]) : undefined}
                  />
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {area === "llm" && (
        <section className="lp-section border-t">
          <div className="lp-container">
            <h2 className="lp-title mb-8">{m.hub.models}</h2>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {LLM_MODELS.map((model) => (
                <li key={model.slug}>
                  {/* Models have no page of their own. */}
                  <div className="flex h-full flex-col rounded-lg border bg-white p-5">
                    <span className="font-semibold">{model.name}</span>
                    <span className="mt-1 text-sm text-muted-foreground">{PROVIDER_NAMES[model.provider]}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <OtherAreas locale={locale} current={area} />
    </Page>
  )
}

// ---------- Pages under an area: a capability ----------

export function areaPageParams(area: FeatureArea) {
  return () => areaSlugs(area).map((slug) => ({ slug }))
}

export function areaSlugMetadata(locale: Locale, area: FeatureArea, slug: string) {
  const capability = findCapability(area, slug)
  if (capability) {
    const copy = capabilityCopy(capability.slug)![locale]
    return pageMetadata({
      title: withBrand(getMessages(locale).features.capability.metaTitle(copy.title)),
      description: truncate(copy.tagline, 160),
      path: localePath(locale, capabilityPath(capability)),
      locale,
      page: capabilityPaths(capability),
    })
  }
  return {}
}

export function AreaSlugPage({ locale, area, slug }: { locale: Locale; area: FeatureArea; slug: string }) {
  const capability = findCapability(area, slug)
  if (capability) return <CapabilityPage locale={locale} capability={capability} />
  return null
}

function requestSample(sample: NonNullable<ReturnType<typeof capabilityCopy>>["sample"], customerRoute: boolean) {
  const query = sample.query ? `?${Object.entries(sample.query).map(([key, value]) => `${key}=${value}`).join("&")}` : ""
  const headers = [
    "Authorization: Bearer <merchant token>",
    ...(customerRoute ? ["x-customer-token: <customer token>"] : []),
    ...Object.entries(sample.headers ?? {}).map(([name, value]) => `${name}: ${value}`),
  ]
  const body = sample.body !== undefined ? `\n\n${JSON.stringify(sample.body, null, 2)}` : ""
  return `${sample.method} ${sample.path}${query}\n${headers.join("\n")}${body}`
}

// Routes that act on one customer carry x-customer-token; the merchant-wide ones and LLM only the Bearer.
const isCustomerRoute = (path: string) => !path.startsWith("/api/merchants/") && !path.startsWith("/api/llm/")

function CapabilityPage({ locale, capability }: { locale: Locale; capability: Capability }) {
  const m = getMessages(locale).features
  const t = m.capability
  const file = capabilityCopy(capability.slug)!
  const copy = file[locale]
  const area = m.areas[capability.area]
  const related = capability.related.map((slug) => findCapability(capability.area, slug)).filter((c): c is Capability => Boolean(c))
  const h1 = t.h1(copy.title)

  return (
    <Page
      locale={locale}
      page={capabilityPaths(capability)}
      jsonLd={[
        faqJsonLd(copy.faq),
        breadcrumbJsonLd(locale, [
          { name: area.name, path: areaPath(capability.area) },
          { name: copy.title, path: capabilityPath(capability) },
        ]),
      ]}
    >
      <Hero
        locale={locale}
        crumbs={[{ name: area.name, path: areaPath(capability.area) }, { name: copy.title }]}
        eyebrow={area.name}
        h1={h1}
        intro={copy.intro}
        logo={capability.integrations[0] ? integrationLogo(capability.integrations[0]) : null}
        aside={
          <>
            <h2 className="mb-3 text-lg font-semibold tracking-tight">{t.request}</h2>
            <Code>{requestSample(file.sample, isCustomerRoute(file.sample.path))}</Code>
          </>
        }
      />

      <section className="lp-section border-t">
        <div className="lp-container grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="lp-title mb-6">{t.can}</h2>
            <Bullets items={copy.can} />
          </div>
          <div>
            <h2 className="lp-title mb-6">{t.rules}</h2>
            <Bullets items={copy.rules} icon="info" />
          </div>
        </div>
      </section>

      {file.fields.length > 0 && (
        <section className="lp-section border-t bg-muted/40">
          <div className="lp-container">
            <h2 className="lp-title mb-8">{t.fields}</h2>
            <div className="overflow-x-auto rounded-xl border bg-white">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
                  <tr>
                    <th className="px-5 py-3 font-semibold">{t.columns.name}</th>
                    <th className="px-5 py-3 font-semibold">{t.columns.type}</th>
                    <th className="px-5 py-3 font-semibold">{t.columns.required}</th>
                    <th className="px-5 py-3 font-semibold">{t.columns.description}</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {file.fields.map((field) => (
                    <tr key={field.name} className="align-top">
                      <td className="px-5 py-4 font-mono text-[13px] font-medium">{field.name}</td>
                      <td className="px-5 py-4 font-mono text-[13px] text-muted-foreground">{field.type}</td>
                      <td className="px-5 py-4">{field.required ? t.yes : t.no}</td>
                      <td className="px-5 py-4 leading-relaxed text-muted-foreground">{field.description[locale]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      <section className="lp-section border-t">
        <div className="lp-container">
          <h2 className="lp-title mb-8">{t.useCases}</h2>
          <ul className="grid gap-px overflow-hidden rounded-xl border bg-border md:grid-cols-3">
            {copy.useCases.map((useCase) => (
              <li key={useCase.title} className="bg-white p-7">
                <h3 className="text-lg font-semibold tracking-tight">{useCase.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{useCase.body}</p>
              </li>
            ))}
          </ul>
          {capability.integrations.length > 0 && (
            <div className="mt-10">
              <h2 className="mb-4 text-xl font-semibold tracking-tight">{t.worksWith}</h2>
              <ul className="flex flex-wrap gap-3">
                {capability.integrations.map((slug) => (
                  <li key={slug} className="flex items-center gap-2 rounded-md border bg-white px-3 py-2 text-sm font-medium">
                    {integrationLogo(slug) && <img src={integrationLogo(slug)!} alt="" className="h-5 w-5 object-contain" />}
                    {integrationName(slug)}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <section className="lp-section border-t bg-muted/40">
        <div className="lp-container grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            <h2 className="lp-title mb-8">{t.faq}</h2>
            <FaqList items={copy.faq} />
          </div>
          <div>
            <h2 className="mb-5 text-xl font-semibold tracking-tight">{t.related}</h2>
            <ul className="space-y-3">
              {related.map((item) => {
                const href = capabilityHref(locale, item)
                return (
                  <li key={item.slug}>
                    {href ? (
                      <a
                        href={href}
                        className="flex items-center justify-between gap-3 rounded-md border bg-white px-4 py-3 font-medium transition-colors hover:border-primary"
                      >
                        {capabilityTitle(locale, item)}
                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="block rounded-md border bg-white px-4 py-3 font-medium">
                        {capabilityTitle(locale, item)}
                      </span>
                    )}
                  </li>
                )
              })}
            </ul>
            <a href={pageHref(locale, capability.area)} className="lp-link mt-6 inline-flex items-center gap-1.5 text-sm">
              {t.seeAll(area.name)}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </Page>
  )
}
