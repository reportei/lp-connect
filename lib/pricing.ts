// The published price of the Connect, written out so crawlers and AI assistants can read it without the app's embed.
// The app charges from config/billing.php in connect-app (base_price_cents, included_connections, band_prices_cents
// and the international ruler). This file is a copy of those values: when they change there, change them here in
// the same release. Every page that states a price reads from here, never from a literal in the text.

import type { Locale } from "@/lib/i18n"

export const PRICING = {
  BRL: { symbol: "R$", base: 299, included: 10, extra: 16 },
  USD: { symbol: "US$", base: 25, included: 10, extra: 2 },
} as const

export type Currency = keyof typeof PRICING

export const TRIAL_DAYS = 15

// The account sizes shown in the price tables.
export const PRICE_EXAMPLES = [10, 25, 50, 100, 200] as const

// Where each language is billed by default: reais in Portuguese, dollars elsewhere.
export function currencyFor(locale: Locale): Currency {
  return locale === "pt" ? "BRL" : "USD"
}

export function monthlyPrice(currency: Currency, connections: number) {
  const plan = PRICING[currency]
  return plan.base + Math.max(0, connections - plan.included) * plan.extra
}

// "R$ 1.739" or "US$ 1,005". The thousands separator follows the reader's language, the symbol follows the currency.
export function money(currency: Currency, value: number, locale: Locale = currency === "BRL" ? "pt" : "en") {
  const numberLocale = locale === "pt" ? "pt-BR" : "en-US"
  return `${PRICING[currency].symbol} ${new Intl.NumberFormat(numberLocale).format(value)}`
}

// Shorthand for the comparison articles, which are in English and in dollars.
export function usd(connections: number) {
  return money("USD", monthlyPrice("USD", connections), "en")
}

// First account count at which a competitor's price drops to the Connect's or below. `competitorPrice` gives the
// competitor's monthly price for a number of accounts. Returns null when it never happens up to `limit`.
export function breakEven(competitorPrice: (accounts: number) => number, from: number = PRICING.USD.included, limit = 5000) {
  for (let accounts = from; accounts <= limit; accounts++) {
    if (competitorPrice(accounts) <= monthlyPrice("USD", accounts)) return accounts
  }
  return null
}
