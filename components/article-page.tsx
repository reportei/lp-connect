import type { ReactNode } from "react"
import { withBase } from "@/lib/base-path"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CTASection } from "@/components/cta-section"
import { FaqList, JsonLd, breadcrumbJsonLd } from "@/components/platform-page"
import { ARTICLE_AUTHOR, plainText, type Article, type ArticleBlock } from "@/lib/articles/types"
import { appUrl, pricingHref } from "@/lib/i18n"
import { absoluteUrl, pageMetadata } from "@/lib/seo"

const LOCALE = "en" as const

// **bold** and [label](url), nothing else.
export function RichText({ text }: { text: string }): ReactNode {
  const parts = text.split(/(\*\*.+?\*\*|\[.+?\]\(.+?\))/g).filter(Boolean)
  return parts.map((part, i) => {
    const bold = part.match(/^\*\*(.+)\*\*$/)
    if (bold) {
      return (
        <strong key={i} className="font-semibold text-foreground">
          <RichText text={bold[1]} />
        </strong>
      )
    }
    const link = part.match(/^\[(.+?)\]\((.+?)\)$/)
    if (link) {
      const internal = link[2].startsWith("/")
      return (
        <a
          key={i}
          href={internal ? withBase(link[2]) : link[2]}
          {...(internal ? {} : { target: "_blank", rel: "noopener noreferrer" })}
          className="text-primary underline underline-offset-4"
        >
          {link[1]}
        </a>
      )
    }
    return part
  })
}

function Block({ block }: { block: ArticleBlock }) {
  if (typeof block === "string") {
    return (
      <p className="leading-relaxed text-muted-foreground">
        <RichText text={block} />
      </p>
    )
  }

  if ("h3" in block) {
    return (
      <h3 className="pt-4 text-xl font-semibold tracking-tight">
        <RichText text={block.h3} />
      </h3>
    )
  }

  if ("note" in block) {
    return (
      <p className="text-sm leading-relaxed text-muted-foreground">
        <RichText text={block.note} />
      </p>
    )
  }

  if ("table" in block) {
    const [head, ...rows] = block.table
    const align = (i: number) => (block.numeric && i > 0 ? "text-right" : "text-left")
    return (
      <div className="overflow-x-auto rounded-lg border">
        <table className={`w-full border-collapse text-sm ${block.wide ? "min-w-[960px]" : "min-w-[640px]"}`}>
          <thead className="bg-muted/60">
            <tr>
              {head.map((cell, i) => (
                <th key={i} scope="col" className={`px-4 py-3 font-semibold ${align(i)}`}>
                  <RichText text={cell} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row[0]} className="border-t align-top">
                {row.map((cell, i) =>
                  i === 0 ? (
                    <th key={i} scope="row" className="px-4 py-3 text-left font-semibold">
                      <RichText text={cell} />
                    </th>
                  ) : (
                    <td key={i} className={`px-4 py-3 leading-relaxed text-muted-foreground ${align(i)}`}>
                      <RichText text={cell} />
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  const List = block.ordered ? "ol" : "ul"
  return (
    <List className={`space-y-2 pl-6 leading-relaxed text-muted-foreground ${block.ordered ? "list-decimal" : "list-disc"}`}>
      {block.list.map((item) => (
        <li key={item}>
          <RichText text={item} />
        </li>
      ))}
    </List>
  )
}

export function articleMetadata(article: Article) {
  return pageMetadata({
    title: article.title,
    description: article.description,
    path: article.path,
    locale: LOCALE,
    page: article.partial,
  })
}

export function ArticlePageView({ article }: { article: Article }) {
  const faq = article.faq.map((item) => ({ q: item.q, a: plainText(item.a) }))
  const organization = { "@type": "Organization", name: "Reportei", url: "https://reportei.com" }

  return (
    <div className="connect-page min-h-screen">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Article",
              headline: article.h1,
              description: article.description,
              inLanguage: "en",
              datePublished: article.published,
              dateModified: article.updated,
              author: { "@type": "Person", name: ARTICLE_AUTHOR.name, jobTitle: ARTICLE_AUTHOR.jobTitle, worksFor: organization },
              publisher: organization,
              mainEntityOfPage: absoluteUrl(article.path),
            },
            {
              "@type": "FAQPage",
              mainEntity: faq.map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: { "@type": "Answer", text: item.a },
              })),
            },
          ],
        }}
      />
      <JsonLd data={breadcrumbJsonLd(article.breadcrumb)} />
      <Header locale={LOCALE} page={article.partial} />
      <main>
        <section className="lp-hero">
          <div className="lp-container">
            <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted-foreground">
              {article.breadcrumb.map((item, i) =>
                i < article.breadcrumb.length - 1 ? (
                  <span key={item.path}>
                    <a href={withBase(item.path)} className="hover:text-foreground">
                      {item.name}
                    </a>
                    <span className="mx-2" aria-hidden="true">
                      /
                    </span>
                  </span>
                ) : (
                  <span key={item.path} className="text-foreground">
                    {item.name}
                  </span>
                ),
              )}
            </nav>
            <p className="lp-eyebrow mb-4">{article.eyebrow}</p>
            <h1 className="lp-title max-w-[24ch] text-[clamp(2.2rem,4vw,3.4rem)]">{article.h1}</h1>
            <p className="mt-5 text-sm text-muted-foreground">
              By {ARTICLE_AUTHOR.name}, {ARTICLE_AUTHOR.role}. Last updated <time dateTime={article.updated}>{article.updatedLabel}</time>.
            </p>
            {article.priceExample && (
              <aside aria-label="Monthly price example" className="mt-6 max-w-3xl rounded-2xl border border-primary/20 bg-primary/5 p-5 sm:p-6">
                <p className="text-sm font-semibold text-primary">Monthly platform fees in USD</p>
                <p className="mt-1 text-lg font-semibold">{article.priceExample.scenario}</p>
                <dl className="mt-4 grid grid-cols-2 gap-3 border-y border-primary/15 py-4">
                  {[
                    ["Reportei Connect", article.priceExample.ourPrice],
                    [article.priceExample.provider, article.priceExample.theirPrice],
                  ].map(([name, value]) => (
                    <div key={name} className="flex flex-col justify-between gap-1">
                      <dt className="text-sm font-medium">{name}</dt>
                      <dd className="text-2xl font-semibold tabular-nums sm:text-3xl">{value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-pretty text-sm leading-relaxed">{article.priceExample.details}</p>
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
                  <a href={appUrl(LOCALE, "/signup")} className="lp-button">Start for free</a>
                  <a href={pricingHref(LOCALE)} className="lp-link">Connect pricing</a>
                  <a href={article.priceExample.source.href} target="_blank" rel="noopener noreferrer" className="lp-link">
                    {article.priceExample.source.label}
                  </a>
                </div>
              </aside>
            )}
            <div className="mt-6 max-w-3xl space-y-4">
              {article.lead.map((paragraph) => (
                <p key={paragraph} className="text-lg leading-relaxed text-muted-foreground">
                  <RichText text={paragraph} />
                </p>
              ))}
            </div>
            {!article.priceExample && (
              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-5">
                <a href={appUrl(LOCALE, "/signup")} className="lp-button">
                  Start for free
                </a>
                <a href={pricingHref(LOCALE)} className="lp-link text-sm">
                  See pricing
                </a>
              </div>
            )}
          </div>
        </section>

        {article.sections.map((section, i) => (
          <section key={section.h2} className={`lp-section border-t ${i % 2 ? "bg-muted/40" : ""}`}>
            <div className="lp-container max-w-5xl">
              <h2 className="lp-title mb-8">{section.h2}</h2>
              <div className="space-y-5">
                {section.blocks.map((block, j) => (
                  <Block key={j} block={block} />
                ))}
              </div>
            </div>
          </section>
        ))}

        <section className="lp-section border-t">
          <div className="lp-container max-w-4xl">
            <h2 className="lp-title mb-8">Frequently asked questions</h2>
            <FaqList items={faq} />
            <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
              Sources checked on {article.updatedLabel}:{" "}
              {article.sources.map((source, i) => (
                <span key={source.href}>
                  {i > 0 && "; "}
                  <a href={source.href} target="_blank" rel="nofollow noopener noreferrer" className="underline underline-offset-4">
                    {source.label}
                  </a>
                </span>
              ))}
              . {article.trademarks}
            </p>
          </div>
        </section>

        <CTASection locale={LOCALE} />
      </main>
      <Footer locale={LOCALE} page={article.partial} />
    </div>
  )
}
