// Long-form English pages: the comparison guide and the "X alternative" pages.
// Text fields accept two inline marks: **bold** and [label](url). A url starting with "/" is a path inside the
// site (without /connect), anything else is external.

import type { PartialPage } from "@/lib/i18n"

export type ArticleBlock =
  | string
  | { h3: string }
  | { list: string[]; ordered?: boolean }
  // First row is the header. `numeric` right-aligns every column but the first; `wide` gives many columns room to scroll.
  | { table: string[][]; numeric?: boolean; wide?: boolean }
  | { note: string }

export type ArticleSection = { h2: string; blocks: ArticleBlock[] }

export type ArticleFaq = { q: string; a: string }

export type Article = {
  // Path inside the site, with the locale prefix: "/en/composio-alternative".
  path: string
  partial: PartialPage
  title: string
  description: string
  eyebrow: string
  h1: string
  // ISO date of the last fact check, and how it reads on the page.
  updated: string
  updatedLabel: string
  breadcrumb: { name: string; path: string }[]
  lead: string[]
  sections: ArticleSection[]
  faq: ArticleFaq[]
  sources: { label: string; href: string }[]
  // Brand names used on the page that belong to someone else.
  trademarks: string
}

export const ARTICLE_AUTHOR = {
  name: "Renan Caixeiro",
  role: "Co-founder at Reportei",
  jobTitle: "Co-founder",
}

// Inline marks removed, for JSON-LD and meta text.
export function plainText(text: string) {
  return text.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\[(.+?)\]\((.+?)\)/g, "$1")
}
