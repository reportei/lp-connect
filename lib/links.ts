import { appUrl, type Locale } from "@/lib/i18n"

// Where "How we bill" sends the visitor, from the price section and from the FAQ.
// The help-center article on billing is not published yet, so for now this is the app's public price page,
// which explains what a connection is and how the bill is calculated. Swap it here when the article exists.
export function billingHelpUrl(locale: Locale) {
  return appUrl(locale, "/prices")
}
