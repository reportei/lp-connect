// What the English comparison pages say about the Connect itself, in one place so the four pages never disagree.
// Counts come from lib/catalog.ts and prices from lib/pricing.ts. The rest mirrors what the Portuguese pages and
// the app already state: check them before changing a sentence here.

import { docsUrl } from "@/lib/links"
import { CATALOG_COUNT, NATIVE_COUNT, TOOLKIT_COUNT } from "@/lib/catalog"
import { FREE_CONNECTIONS, money, monthlyPrice, priceSummary, tierSentence } from "@/lib/pricing"

const n = (value: number) => new Intl.NumberFormat("en-US").format(value)

// Preserve the original vendor research date for unchanged comparisons.
export const OFFER_REVIEW = { iso: "2027-01-01", label: "January 1, 2027" }
export const UPDATED = { iso: "2026-12-01", label: "December 1, 2026" }

export const CONNECT = {
  total: n(CATALOG_COUNT),
  native: String(NATIVE_COUNT),
  toolkits: n(TOOLKIT_COUNT),
  // "free up to 2 connections, then US$ 6 down to US$ 1 per connection a month, by volume tier"
  price: priceSummary("USD", "en"),
  priceShort: `Free up to ${FREE_CONNECTIONS} connections, then ${tierSentence("USD", "en")} a month`,
  tiers: tierSentence("USD", "en"),
  free: FREE_CONNECTIONS,
  at10: `${money("USD", monthlyPrice("USD", 10), "en")}/month`,
  brl: `free up to ${FREE_CONNECTIONS} connections, then ${tierSentence("BRL", "en")} a month`,
  freePlan: `Free for up to ${FREE_CONNECTIONS} connections, with no time limit`,
  // Posts: the six networks of the Posts area.
  publishing: "Instagram, Facebook, Threads, LinkedIn, Pinterest, and YouTube Shorts",
  publishingCount: 6,
  // Metrics integrations for platforms used mostly in Brazil and Latin America.
  latamNative: "RD Station, Kommo, Nuvemshop, Hotmart, Kiwify, Eduzz, and iFood",
  // Brazilian apps reached through toolkits (actions, not metrics).
  latamToolkits: "Mercado Livre, Mercado Pago, Asaas, and Conta Azul",
  // Ads: campaigns, ad sets and ads are created on the six networks; the rest of the management is Meta Ads only.
  ads: "Creates campaigns, ad sets, and ads on Meta Ads, Google Ads, TikTok Ads, LinkedIn Ads, Pinterest Ads, and ChatGPT Ads. Pausing, budget edits, and duplication on Meta Ads",
  auth: "Hosted connection screen. Native integrations run on Reportei's approved apps; OAuth toolkits use your own app credentials.",
  mcp: "No hosted MCP server. REST API with a public OpenAPI 3.1 specification.",
  scheduling: "No. The API publishes when you call it; the calendar stays in your app.",
  docs: docsUrl("en"),
  openapi: "https://connect.reportei.com/openapi.json",
}

export const CONNECT_SOURCES = [
  { label: "Reportei Connect documentation", href: CONNECT.docs },
  { label: "Reportei Connect OpenAPI", href: CONNECT.openapi },
]
