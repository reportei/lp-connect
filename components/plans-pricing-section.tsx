import { PricingEmbed } from "@/components/pricing-embed"
import { appEmbedUrl, appUrl, type Locale } from "@/lib/i18n"
import { billingHelpUrl } from "@/lib/links"
import { getMessages } from "@/lib/messages"

// No price is written in this repo. Plan, included connections and the calculator come from the app's embed,
// which reads config/billing.php in connect-app: a new price list changes there and shows up here by itself.
export function PlansPricingSection({ locale }: { locale: Locale }) {
  const t = getMessages(locale).pricing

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
