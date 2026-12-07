// The published price of the Connect, written out so crawlers and AI assistants can read it without the app's embed.
// The app charges from config/billing.php in connect-app (`tiers` and `international.tiers`). This file is a copy of
// those values: when they change there, change them here in the same release. Every page that states a price reads
// from here, never from a literal in the text.
//
// Graduated tiers: each connection is priced by the tier it falls in, so 101 connections in reais are
// 2 free + 8 × 32 + 90 × 16 + 1 × 5. The first tier is free and ends where the app's free plan ends.

import type { Locale } from "@/lib/i18n"

export type Tier = { upTo: number | null; price: number }

export const PRICING = {
  BRL: {
    symbol: "R$",
    tiers: [
      { upTo: 2, price: 0 },
      { upTo: 10, price: 32 },
      { upTo: 100, price: 16 },
      { upTo: null, price: 5 },
    ],
  },
  USD: {
    symbol: "US$",
    tiers: [
      { upTo: 2, price: 0 },
      { upTo: 10, price: 6 },
      { upTo: 100, price: 3 },
      { upTo: null, price: 1 },
    ],
  },
} as const satisfies Record<string, { symbol: string; tiers: readonly Tier[] }>

export type Currency = keyof typeof PRICING

// Connections the free plan keeps active with no end date, after the trial.
export const FREE_CONNECTIONS = PRICING.BRL.tiers[0].upTo

export const TRIAL_DAYS = 15

// The account sizes shown in the price tables.
export const PRICE_EXAMPLES = [2, 10, 25, 50, 100, 200] as const

// Where each language is billed by default: reais in Portuguese, dollars elsewhere.
export function currencyFor(locale: Locale): Currency {
  return locale === "pt" ? "BRL" : "USD"
}

export type TierLine = { from: number; upTo: number | null; quantity: number; price: number }

// The tiers with their bounds resolved and how many of `connections` fall in each one.
export function tierLines(currency: Currency, connections = 0): TierLine[] {
  let previous = 0
  return PRICING[currency].tiers.map((tier) => {
    const ceiling = tier.upTo ?? Math.max(connections, previous)
    const line = { from: previous + 1, upTo: tier.upTo, quantity: Math.max(0, Math.min(connections, ceiling) - previous), price: tier.price }
    previous = tier.upTo ?? previous
    return line
  })
}

export function monthlyPrice(currency: Currency, connections: number) {
  return tierLines(currency, connections).reduce((sum, line) => sum + line.quantity * line.price, 0)
}

// The price per connection in each paid tier, cheapest last: [32, 16, 5].
export function paidTierPrices(currency: Currency) {
  return PRICING[currency].tiers.filter((tier) => tier.price > 0).map((tier) => tier.price)
}

// "R$ 1.739" or "US$ 1,005". The thousands separator follows the reader's language, the symbol follows the currency.
export function money(currency: Currency, value: number, locale: Locale = currency === "BRL" ? "pt" : "en") {
  const numberLocale = locale === "pt" ? "pt-BR" : "en-US"
  return `${PRICING[currency].symbol} ${new Intl.NumberFormat(numberLocale).format(value)}`
}

export const ordinalEn = (value: number) => {
  const suffix = value % 100 >= 11 && value % 100 <= 13 ? "th" : ({ 1: "st", 2: "nd", 3: "rd" } as Record<number, string>)[value % 10] ?? "th"
  return `${value}${suffix}`
}

// The paid tiers in a sentence: "R$ 32 da 3ª à 10ª conexão, R$ 16 da 11ª à 100ª e R$ 5 a partir da 101ª".
export function tierSentence(currency: Currency, locale: "pt" | "en") {
  const parts = tierLines(currency)
    .filter((line) => line.price > 0)
    .map((line, i) => {
      const price = money(currency, line.price, locale)
      if (locale === "pt") {
        const noun = i === 0 ? " conexão" : ""
        return line.upTo === null ? `${price} a partir da ${line.from}ª` : `${price} da ${line.from}ª à ${line.upTo}ª${noun}`
      }
      const noun = i === 0 ? " connection" : ""
      return line.upTo === null
        ? `${price} from the ${ordinalEn(line.from)} on`
        : `${price} from the ${ordinalEn(line.from)} to the ${ordinalEn(line.upTo)}${noun}`
    })
  const last = parts.pop()
  return locale === "pt" ? `${parts.join(", ")} e ${last}` : `${parts.join(", ")}, and ${last}`
}

// The price in one line: "grátis até 2 conexões e, depois, de R$ 32 a R$ 5 por conexão por mês, conforme a faixa".
export function priceSummary(currency: Currency, locale: "pt" | "en") {
  const prices = paidTierPrices(currency)
  const highest = money(currency, prices[0], locale)
  const lowest = money(currency, prices[prices.length - 1], locale)
  return locale === "pt"
    ? `grátis até ${FREE_CONNECTIONS} conexões e, depois, de ${highest} a ${lowest} por conexão por mês, conforme a faixa`
    : `free up to ${FREE_CONNECTIONS} connections, then ${highest} down to ${lowest} per connection a month, by volume tier`
}

// Shorthand for the comparison articles, which are in English and in dollars.
export function usd(connections: number) {
  return money("USD", monthlyPrice("USD", connections), "en")
}

// First account count at which a competitor's price drops to the Connect's or below. `competitorPrice` gives the
// competitor's monthly price for a number of accounts. Returns null when it never happens up to `limit`.
export function breakEven(competitorPrice: (accounts: number) => number, from = 1, limit = 5000) {
  for (let accounts = from; accounts <= limit; accounts++) {
    if (competitorPrice(accounts) <= monthlyPrice("USD", accounts)) return accounts
  }
  return null
}
