import { withBase } from "@/lib/base-path"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CTASection } from "@/components/cta-section"
import { PricingEmbed } from "@/components/pricing-embed"
import { FaqList, JsonLd } from "@/components/platform-page"
import { appEmbedUrl, appUrl, localePath, pagePath as sitePagePath } from "@/lib/i18n"
import { billingHelpUrl } from "@/lib/links"
import { getMessages } from "@/lib/messages"
import { currencyFor } from "@/lib/pricing"
import { pricingPageText, type PricingLocale } from "@/lib/pricing-page"
import { SITE_NAME, absoluteUrl, pageMetadata } from "@/lib/seo"

const pagePath = (locale: PricingLocale) => sitePagePath(locale, "pricing") as string

export function pricingPageMetadata(locale: PricingLocale) {
  const t = pricingPageText(locale)
  return pageMetadata({ title: t.title, description: t.description, path: pagePath(locale), locale, page: "pricing" })
}

// The price in plain HTML: answer, table and FAQ render without JavaScript and without the app's iframe.
// The calculator below them is the app's embed, kept as a complement.
export function PricingPage({ locale }: { locale: PricingLocale }) {
  const t = pricingPageText(locale)
  const embed = getMessages(locale).pricing
  const currency = currencyFor(locale)
  const url = absoluteUrl(pagePath(locale))
  const home = absoluteUrl(localePath(locale, "/"))
  // Each language leads with its own currency.
  const amounts = (row: (typeof t.rows)[number]) => (locale === "pt" ? [row.brl, row.usd] : [row.usd, row.brl])
  const tierPrices = (tier: (typeof t.tiers)[number]) =>
    locale === "pt"
      ? [t.tierPrice("BRL", tier.brl), t.tierPrice("USD", tier.usd)]
      : [t.tierPrice("USD", tier.usd), t.tierPrice("BRL", tier.brl)]

  return (
    <div className="connect-page min-h-screen">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "SoftwareApplication",
              name: SITE_NAME,
              applicationCategory: "DeveloperApplication",
              operatingSystem: "Web",
              url: home,
              description: t.schemaDescription,
              offers: {
                "@type": "Offer",
                price: "0.00",
                priceCurrency: currency,
                url,
                availability: "https://schema.org/InStock",
                description: t.offerDescription,
              },
            },
            {
              "@type": "FAQPage",
              mainEntity: t.faq.map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: { "@type": "Answer", text: item.a },
              })),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: SITE_NAME, item: home },
                { "@type": "ListItem", position: 2, name: t.breadcrumb, item: url },
              ],
            },
          ],
        }}
      />
      <Header locale={locale} page="pricing" />
      <main>
        <section className="lp-hero">
          <div className="lp-container">
            <p className="lp-eyebrow mb-4">{t.eyebrow}</p>
            <h1 className="lp-title max-w-[24ch] text-[clamp(2.2rem,4vw,3.4rem)]">{t.h1}</h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">{t.answer}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-5">
              <a href={appUrl(locale, "/signup")} className="lp-button">
                {t.signup}
              </a>
              <a href="#calculadora" className="lp-link text-sm">
                {t.simulate}
              </a>
            </div>
          </div>
        </section>

        <section className="lp-section border-t">
          <div className="lp-container max-w-5xl">
            <h2 className="lp-title mb-4">{t.tiersTitle}</h2>
            <p className="mb-8 max-w-3xl leading-relaxed text-muted-foreground">{t.tiersCopy}</p>
            <div className="mb-16 overflow-x-auto rounded-xl border">
              <table className="w-full min-w-[560px] border-collapse text-left">
                <thead className="bg-muted/60 text-sm">
                  <tr>
                    {t.tierColumns.map((column, i) => (
                      <th key={column} scope="col" className={`px-5 py-4 font-semibold ${i > 0 ? "text-right" : ""}`}>
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {t.tiers.map((tier) => {
                    const [first, second] = tierPrices(tier)
                    return (
                      <tr key={tier.from} className="border-t">
                        <th scope="row" className="px-5 py-4 font-semibold">
                          {t.tierRange(tier.from, tier.upTo)}
                        </th>
                        <td className="whitespace-nowrap px-5 py-4 text-right font-semibold">{first}</td>
                        <td className="whitespace-nowrap px-5 py-4 text-right text-muted-foreground">{second}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            <h2 className="lp-title mb-4">{t.tableTitle}</h2>
            <p className="mb-8 max-w-3xl leading-relaxed text-muted-foreground">{t.tableCopy}</p>
            <div className="overflow-x-auto rounded-xl border">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead className="bg-muted/60 text-sm">
                  <tr>
                    {t.columns.map((column, i) => (
                      <th key={column} scope="col" className={`px-5 py-4 font-semibold ${i === 1 || i === 2 ? "text-right" : ""}`}>
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {t.rows.map((row) => {
                    const [first, second] = amounts(row)
                    return (
                      <tr key={row.connections} className="border-t align-top">
                        <th scope="row" className="px-5 py-4 font-semibold">
                          {t.connections(row.connections)}
                        </th>
                        <td className="whitespace-nowrap px-5 py-4 text-right font-semibold">
                          {row.free ? t.freePrice : `${first}${t.perMonth}`}
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 text-right text-muted-foreground">
                          {row.free ? t.freePrice : `${second}${t.perMonth}`}
                        </td>
                        <td className="px-5 py-4 text-sm leading-relaxed text-muted-foreground">
                          {row.free ? t.freeRow : row.breakdown}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            <div className="mt-12 max-w-3xl">
              <h2 className="text-2xl font-semibold tracking-tight">{t.connectionTitle}</h2>
              <ul className="mt-5 list-disc space-y-2 pl-6 leading-relaxed text-muted-foreground">
                {t.connectionLines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <p className="mt-5">
                <a href={billingHelpUrl(locale)} className="text-primary underline underline-offset-4">
                  {t.howWeBill}
                </a>
              </p>
            </div>
          </div>
        </section>

        <section id="calculadora" className="lp-section border-t bg-muted/60">
          <div className="lp-container">
            <div className="mb-10 max-w-3xl">
              <h2 className="lp-title mb-4">{t.calculatorTitle}</h2>
              <p className="leading-relaxed text-muted-foreground">{t.calculatorCopy}</p>
            </div>
            <PricingEmbed
              src={appEmbedUrl(locale, "/prices/embed")}
              pricesUrl={appUrl(locale, "/prices")}
              t={{
                embedTitle: embed.embedTitle,
                fallbackTitle: embed.fallbackTitle,
                fallbackBody: embed.fallbackBody,
                fallbackCta: embed.fallbackCta,
              }}
            />
          </div>
        </section>

        <section className="lp-section border-t">
          <div className="lp-container max-w-4xl">
            <h2 className="lp-title mb-8">{t.faqTitle}</h2>
            <FaqList items={t.faq} />
            <p className="mt-8 text-sm text-muted-foreground">
              <a href={withBase(localePath(locale, "/"))} className="underline underline-offset-4">
                {SITE_NAME}
              </a>
            </p>
          </div>
        </section>

        <CTASection locale={locale} />
      </main>
      <Footer locale={locale} page="pricing" />
    </div>
  )
}
