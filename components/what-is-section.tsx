import type { Locale } from "@/lib/i18n"
import { HOME_TOOL_COUNT, NATIVE_COUNT, TOOLKIT_COUNT } from "@/lib/catalog"
import { getMessages } from "@/lib/messages"

export function WhatIsSection({ locale }: { locale: Locale }) {
  const t = getMessages(locale).whatIs

  return (
    <section id="what-is" className="lp-section bg-background">
      <div className="lp-container grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <h2 className="lp-title max-w-[16ch]">{t.title}</h2>
        <div>
          <p className="lp-copy">{t.copy(NATIVE_COUNT, TOOLKIT_COUNT, HOME_TOOL_COUNT)}</p>
          <p className="mt-5 max-w-[54ch] text-sm leading-relaxed text-muted-foreground">{t.about}</p>
        </div>
      </div>
    </section>
  )
}
