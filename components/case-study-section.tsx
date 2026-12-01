import { withBase } from "@/lib/base-path"
import LeadsterCarousel from "@/components/leadster-carousel"
import type { Locale } from "@/lib/i18n"
import { getMessages } from "@/lib/messages"

// Social proof, not a feature tour: who the customer is, what they got, and a way to read the rest.
export function CaseStudySection({ locale }: { locale: Locale }) {
  const m = getMessages(locale)
  const t = m.caseStudy

  return (
    <section id="case-study" className="lp-section border-y bg-muted/40">
      <div className="lp-container grid items-center gap-10 lg:grid-cols-[0.8fr_1.4fr] lg:gap-14">
        <div>
          <p className="mb-6 inline-flex rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
            {t.badge}
          </p>
          <img
            src={withBase("/images/clients/leadster.png")}
            alt="Leadster"
            width={400}
            height={57}
            loading="lazy"
            className="mb-7 h-10 w-auto"
          />
          <h2 className="lp-title mb-5 text-[clamp(1.7rem,2.6vw,2.4rem)]">{t.title}</h2>
          <p className="text-base leading-relaxed text-muted-foreground md:text-lg">{t.body}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href={withBase("/clientes/leadster")} className="lp-button">
              {t.readCase}
            </a>
            <a
              href="https://www.youtube.com/watch?v=5SnKj1rrUJM"
              target="_blank"
              rel="noopener noreferrer"
              className="lp-link text-sm"
            >
              {t.watch}
            </a>
          </div>
        </div>
        <div className="min-w-0">
          <LeadsterCarousel t={m.carousel} />
        </div>
      </div>
    </section>
  )
}
