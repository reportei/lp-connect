import { PricingEmbed } from "@/components/pricing-embed"
import { withBase } from "@/lib/base-path"
import { appEmbedUrl, appUrl, partialPagePath, type Locale } from "@/lib/i18n"
import { billingHelpUrl } from "@/lib/links"
import { getMessages } from "@/lib/messages"

// The plan and the calculator come from the app's embed, which reads config/billing.php in connect-app.
// The price in plain HTML lives on the price page, built from lib/pricing.ts.
export function PlansPricingSection({ locale }: { locale: Locale }) {
  const t = getMessages(locale).pricing
  // The price page exists in Portuguese and English only.
  const pricePage = partialPagePath(locale, "pricing")

  return (
    <section id="precos" className="lp-section bg-muted/60">
      <div className="lp-container">
        <div className="mb-10 max-w-3xl">
          <p className="lp-eyebrow mb-3">{t.eyebrow}</p>
          <h2 className="lp-title mb-6">{t.title}</h2>
          <p className="text-lg leading-relaxed text-muted-foreground">{t.copy}</p>
          <p className="mt-4 font-medium">
            {t.connectionLine}{" "}
            <a href={billingHelpUrl(locale)} className="text-primary underline underline-offset-4">
              {t.howWeBill}
            </a>
          </p>
          {pricePage && (
            <p className="mt-3">
              <a href={withBase(pricePage)} className="text-primary underline underline-offset-4">
                {t.fullTable}
              </a>
            </p>
          )}
        </div>

        {/* Served by the app rather than rebuilt here: a copy would be a second published price. */}
        <PricingEmbed
          src={appEmbedUrl(locale, "/prices/embed")}
          pricesUrl={appUrl(locale, "/prices")}
          t={{
            embedTitle: t.embedTitle,
            fallbackTitle: t.fallbackTitle,
            fallbackBody: t.fallbackBody,
            fallbackCta: t.fallbackCta,
          }}
        />
      </div>
    </section>
  )
}
