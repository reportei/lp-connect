import type { Locale } from "@/lib/i18n"
import { CATALOG_COUNT } from "@/lib/catalog"
import { getMessages } from "@/lib/messages"

export function HowItWorksSection({ locale }: { locale: Locale }) {
  const t = getMessages(locale).howItWorks

  return (
    <section id="how-it-works" className="lp-section bg-muted/40">
      <div className="lp-container">
        <h2 className="lp-title">{t.title}</h2>
        <p className="lp-copy mt-5">{t.copy}</p>

        <ol className="mt-12 grid gap-9 md:grid-cols-3 md:gap-10">
          {t.steps.map((step, i) => (
            <li key={step.title}>
              <div className="mb-5 border-b border-border pb-4 text-lg font-semibold text-primary" aria-hidden="true">
                {i + 1}
              </div>
              <h3 className="text-xl font-semibold tracking-tight">{step.title}</h3>
              <p className="mt-3 max-w-[42ch] text-base leading-relaxed text-muted-foreground">{step.body(CATALOG_COUNT)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
