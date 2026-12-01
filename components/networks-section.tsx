"use client"

import { fill } from "@/lib/fill"
import type { Messages } from "@/lib/messages"
import { ArrowRight, Plug, Search } from "lucide-react"
import { useMemo, useState } from "react"
import { INTEGRATION_CATEGORIES, type CatalogEntry, type IntegrationCategory } from "@/lib/integrations"

// Cards shown before "see all": a dozen on a phone, four rows of five from the tablet up.
// The whole catalog lives on the integrations page, so the home never grows with it.
const MOBILE_LIMIT = 12
const DESKTOP_LIMIT = 20

function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
}

function IntegrationCard({ item, badge, hint }: { item: CatalogEntry; badge: string; hint: string }) {
  const body = (
    <>
      <div className="flex h-9 w-9 shrink-0 items-center justify-center">
        {item.logo ? (
          <img src={item.logo} alt="" loading="lazy" className="max-h-8 max-w-8 object-contain" />
        ) : (
          <Plug className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
        )}
      </div>
      <span className="min-w-0">
        <span className="block text-sm font-medium leading-snug">{item.name}</span>
        {item.toolkit && (
          <span title={hint} className="mt-1 inline-block rounded border px-1.5 text-xs font-medium text-muted-foreground">
            {badge}
          </span>
        )}
      </span>
    </>
  )
  const base = "flex h-full items-center gap-3 rounded-md border bg-white px-4 py-3"

  return item.href ? (
    <a href={item.href} className={`${base} transition-colors hover:border-primary hover:text-primary`}>
      {body}
    </a>
  ) : (
    <div className={base}>{body}</div>
  )
}

type NetworksSectionProps = {
  t: Messages["networks"]
  categories: Messages["categories"]
  entries: CatalogEntry[]
  total: string
  integrationsHref: string
}

export function NetworksSection({ t, categories, entries, total, integrationsHref }: NetworksSectionProps) {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState<IntegrationCategory | null>(null)
  const [expanded, setExpanded] = useState(false)

  const filtering = Boolean(category || query.trim())

  const filtered = useMemo(() => {
    const q = normalize(query.trim())

    return entries.filter(
      (item) =>
        (!category || item.category === category) && (!q || normalize(`${item.name} ${item.search}`).includes(q)),
    )
  }, [query, category, entries])

  const visible = expanded ? filtered : filtered.slice(0, DESKTOP_LIMIT)
  const hiddenOnPhone = !expanded && filtered.length > MOBILE_LIMIT
  const hiddenOnDesktop = !expanded && filtered.length > DESKTOP_LIMIT

  const chip = (selected: boolean) =>
    `shrink-0 whitespace-nowrap rounded-md border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
      selected ? "border-primary bg-primary text-white" : "border-border bg-white text-muted-foreground hover:bg-muted"
    }`

  function pick(next: IntegrationCategory | null) {
    setCategory(next)
    setExpanded(false)
  }

  return (
    <section id="networks" aria-labelledby="integrations-title" className="lp-section">
      <div className="lp-container">
        <div className="mb-8 max-w-3xl">
          <h2 id="integrations-title" className="lp-title mb-5">
            {fill(t.title, { n: total })}
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground">{t.copy}</p>
        </div>

        <label htmlFor="integration-search" className="sr-only">
          {t.searchLabel}
        </label>
        <div className="relative mb-4">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <input
            id="integration-search"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setExpanded(false)
            }}
            placeholder={t.searchPlaceholder}
            className="w-full rounded-md border border-input bg-white py-3 pl-12 pr-4 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          />
        </div>

        {/* One swipeable row on a phone, where ten wrapped chips would take a screen of their own. */}
        <div
          role="group"
          aria-label={t.filterLabel}
          className="-mx-5 mb-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
        >
          <button type="button" aria-pressed={!category} onClick={() => pick(null)} className={chip(!category)}>
            {fill(t.all, { n: total })}
          </button>
          {INTEGRATION_CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => pick(category === c ? null : c)}
              className={chip(category === c)}
            >
              {categories[c]}
            </button>
          ))}
        </div>

        <p className={`text-sm text-muted-foreground ${filtering ? "mb-4" : "sr-only"}`} aria-live="polite">
          {filtering && (filtered.length === 1 ? t.found.one : fill(t.found.other, { n: filtered.length }))}
        </p>

        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-5">
          {visible.map((item, i) => (
            <li
              key={`${item.toolkit ? "toolkit" : "native"}-${item.name}`}
              className={!expanded && i >= MOBILE_LIMIT ? "max-sm:hidden" : undefined}
            >
              <IntegrationCard item={item} badge={t.toolkitBadge} hint={t.toolkitHint} />
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a href={integrationsHref} className="lp-button max-sm:w-full">
            {fill(t.seeAll, { n: total })}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          {filtering && hiddenOnPhone && (
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className={`lp-link text-sm ${hiddenOnDesktop ? "" : "sm:hidden"}`}
            >
              {fill(t.showAll, { n: filtered.length })}
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
