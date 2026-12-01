// What the English comparison pages say about the Connect itself, in one place so the four pages never disagree.
// Counts come from lib/catalog.ts and prices from lib/pricing.ts. The rest mirrors what the Portuguese pages and
// the app already state: check them before changing a sentence here.

import { CATALOG_COUNT, NATIVE_COUNT, TOOLKIT_COUNT } from "@/lib/catalog"
import { PRICING, TRIAL_DAYS, money } from "@/lib/pricing"

const n = (value: number) => new Intl.NumberFormat("en-US").format(value)

export const UPDATED = { iso: "2026-12-01", label: "December 1, 2026" }

export const CONNECT = {
  total: n(CATALOG_COUNT),
  native: String(NATIVE_COUNT),
  toolkits: n(TOOLKIT_COUNT),
  // "US$ 25/month with 10 connections included and US$ 2/month per extra connection"
  price: `${money("USD", PRICING.USD.base, "en")}/month with ${PRICING.USD.included} connections included and ${money("USD", PRICING.USD.extra, "en")}/month per extra connection`,
  priceShort: `${money("USD", PRICING.USD.base, "en")}/mo with ${PRICING.USD.included} connections, ${money("USD", PRICING.USD.extra, "en")} per extra`,
  base: `${money("USD", PRICING.USD.base, "en")}/month`,
  extra: money("USD", PRICING.USD.extra, "en"),
  brl: `${money("BRL", PRICING.BRL.base, "en")}/month with ${PRICING.BRL.included} connections and ${money("BRL", PRICING.BRL.extra, "en")} per extra connection`,
  trial: `${TRIAL_DAYS}-day free trial, no credit card`,
  // Posts: the six networks of the Posts area.
  publishing: "Instagram, Facebook, Threads, LinkedIn, Pinterest, and YouTube Shorts",
  publishingCount: 6,
  // Metrics integrations for platforms used mostly in Brazil and Latin America.
  latamNative: "RD Station, Kommo, Nuvemshop, Hotmart, Kiwify, Eduzz, and iFood",
  // Brazilian apps reached through toolkits (actions, not metrics).
  latamToolkits: "Mercado Livre, Mercado Pago, Asaas, and Conta Azul",
  // Ads: campaigns, ad sets and ads are created on the three networks; the rest of the management is Meta Ads only.
  ads: "Creates campaigns, ad sets, and ads on Meta Ads, Google Ads, and TikTok Ads. Pausing, budget edits, and duplication on Meta Ads",
  auth: "Hosted connection screen. Native integrations run on Reportei's approved apps; OAuth toolkits use your own app credentials.",
  mcp: "No hosted MCP server. REST API with a public OpenAPI 3.1 specification.",
  scheduling: "No. The API publishes when you call it; the calendar stays in your app.",
  docs: "https://developers.reportei.com/connect",
  openapi: "https://connect.reportei.com/openapi.json",
}

export const CONNECT_SOURCES = [
  { label: "Reportei Connect documentation", href: CONNECT.docs },
  { label: "Reportei Connect OpenAPI", href: CONNECT.openapi },
]
