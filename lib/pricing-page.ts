// Text of the price page, /precos and /en/pricing. Every value is built from lib/pricing.ts and lib/catalog.ts:
// nothing here is a literal price. The billing rules repeat what the app's own price page says
// (resources/js/i18n/*/pricing.js in connect-app, the `tiers` and `a_tiers` keys); check it before changing a sentence.

import { CATALOG_COUNT, NATIVE_COUNT, TOOLKIT_COUNT } from "@/lib/catalog"
import { formatNumber } from "@/lib/i18n"
import {
  FREE_CONNECTIONS,
  PRICE_EXAMPLES,
  TRIAL_DAYS,
  money,
  ordinalEn,
  monthlyPrice,
  priceSummary,
  tierLines,
  tierSentence,
  type Currency,
} from "@/lib/pricing"

export type PricingLocale = "pt" | "en"

const brl = (locale: PricingLocale, value: number) => money("BRL", value, locale)
const usd = (locale: PricingLocale, value: number) => money("USD", value, locale)

// "2 grátis + 8 × R$ 32 + 15 × R$ 16", in the page's own currency.
function breakdown(locale: PricingLocale, currency: Currency, connections: number) {
  return tierLines(currency, connections)
    .filter((line) => line.quantity > 0)
    .map((line) =>
      line.price === 0
        ? `${line.quantity} ${locale === "pt" ? "grátis" : "free"}`
        : `${line.quantity} × ${money(currency, line.price, locale)}`,
    )
    .join(" + ")
}

export function pricingPageText(locale: PricingLocale) {
  const total = formatNumber(locale, CATALOG_COUNT)
  const toolkits = formatNumber(locale, TOOLKIT_COUNT)
  const pageCurrency: Currency = locale === "pt" ? "BRL" : "USD"
  const rows = PRICE_EXAMPLES.map((connections) => ({
    connections,
    brl: brl(locale, monthlyPrice("BRL", connections)),
    usd: usd(locale, monthlyPrice("USD", connections)),
    free: monthlyPrice(pageCurrency, connections) === 0,
    breakdown: breakdown(locale, pageCurrency, connections),
  }))
  const brlLines = tierLines("BRL")
  const usdLines = tierLines("USD")
  const tiers = brlLines.map((line, i) => ({ from: line.from, upTo: line.upTo, brl: line.price, usd: usdLines[i].price }))

  if (locale === "pt") {
    return {
      title: `Preços do Connect: ${total} plataformas, grátis até ${FREE_CONNECTIONS} conexões`,
      description: `O Reportei Connect é ${priceSummary("BRL", locale)}. Veja as faixas, a tabela de 2 a 200 conexões e simule o seu valor.`,
      breadcrumb: "Preços",
      eyebrow: "Planos e preços",
      h1: `Conecte ${total} plataformas ao seu produto, grátis até ${FREE_CONNECTIONS} conexões`,
      answer: `O Reportei Connect é grátis até ${FREE_CONNECTIONS} conexões, sem prazo. A partir da ${FREE_CONNECTIONS + 1}ª, cada conexão custa o preço da faixa em que cai: ${tierSentence("BRL", locale)}, por mês. Quanto mais você conecta, menos paga por conexão, e não há cobrança por chamada de API. Toda conexão tem o mesmo preço, numa das ${NATIVE_COUNT} integrações nativas ou num dos ${toolkits} toolkits. O teste é de ${TRIAL_DAYS} dias, sem cartão de crédito.`,
      signup: "Começar teste grátis",
      simulate: "Simular meu valor",
      tiersTitle: "Preço por conexão em cada faixa",
      tiersCopy: "Cada conexão é cobrada pelo preço da faixa em que cai. As primeiras são grátis, e as faixas seguintes ficam mais baratas.",
      tierColumns: ["Faixa", "Em reais (Brasil)", "Em dólar (outros países)"],
      tierRange: (from: number, upTo: number | null) => (upTo === null ? `${from} conexões ou mais` : `${from} a ${upTo} conexões`),
      tierPrice: (currency: Currency, price: number) => (price === 0 ? "Grátis" : `${money(currency, price, locale)} por conexão/mês`),
      tiers,
      tableTitle: "Quanto custa de 2 a 200 conexões",
      tableCopy: `Contas do Brasil pagam em reais. Contas de outros países pagam em dólar, com as mesmas faixas: ${tierSentence("USD", locale)}.`,
      columns: ["Conexões ativas", "Em reais (Brasil)", "Em dólar (outros países)", "Como chega no valor"],
      perMonth: "/mês",
      freePrice: "Grátis",
      connections: (count: number) => `${count} conexões`,
      freeRow: `Plano grátis, sem prazo: todas as ${total} plataformas, tela de conexão pronta e webhooks de status`,
      rows,
      calculatorTitle: "Simule o valor para o seu número de conexões",
      calculatorCopy: "A calculadora usa as mesmas faixas da tabela acima.",
      connectionTitle: "O que conta como 1 conexão",
      connectionLines: [
        "1 conexão é 1 conta de 1 cliente seu conectada ao Connect, numa integração nativa ou num toolkit: um perfil do Instagram, uma conta do Meta Ads, um workspace do Notion.",
        "Um cliente com Instagram, Meta Ads e Notion soma 3 conexões. O cliente de demonstração não conta.",
        "A cobrança é antecipada: na renovação, você paga o mês pelas conexões que tem no dia. Conexões novas no meio do ciclo são cobradas no dia seguinte, proporcionais aos dias que faltam.",
      ],
      howWeBill: "Como cobramos",
      faqTitle: "Perguntas frequentes sobre o preço",
      faq: [
        {
          q: "Quanto custa o Reportei Connect?",
          a: `Até ${FREE_CONNECTIONS} conexões ativas, nada: o plano grátis não tem prazo. A partir da ${FREE_CONNECTIONS + 1}ª, cada conexão custa o preço da faixa em que cai: ${tierSentence("BRL", locale)}, por mês. Com 10 conexões, são ${brl(locale, monthlyPrice("BRL", 10))} por mês; com 100, ${brl(locale, monthlyPrice("BRL", 100))}. Contas de fora do Brasil pagam em dólar, com as mesmas faixas: ${tierSentence("USD", locale)}.`,
        },
        {
          q: "O que conta como uma conexão?",
          a: "Cada conta ativa de um cliente seu no Connect, numa integração nativa ou num toolkit: um perfil do Instagram, uma conta do Meta Ads, um workspace do Notion. Um cliente com Instagram, Meta Ads e Notion soma 3 conexões. O cliente de demonstração não conta.",
        },
        {
          q: "Existe cobrança por chamada de API?",
          a: "Não. O valor depende só do número de conexões ativas, não do volume de chamadas.",
        },
        {
          q: "Todas as integrações têm o mesmo preço?",
          a: `Sim. Uma conexão custa o mesmo em qualquer uma das ${NATIVE_COUNT} integrações nativas ou dos ${toolkits} toolkits. O que muda o preço de cada conexão é a faixa: quanto mais conexões, menor o valor de cada uma.`,
        },
        {
          q: "Posso testar antes de pagar?",
          a: `Sim. O teste é de ${TRIAL_DAYS} dias, sem cartão de crédito. Quando ele termina, a conta passa para o plano grátis, sem prazo: com até ${FREE_CONNECTIONS} conexões, todas seguem funcionando; com mais, só ${FREE_CONNECTIONS} continuam funcionando. Para usar todas, você assina e paga pela quantidade de conexões. Nada é apagado.`,
        },
        {
          q: "Como fica a cobrança se eu conectar ou desconectar no meio do mês?",
          a: "A cobrança é antecipada. Na renovação, você paga o mês pelas conexões que tem no dia. Se conectar mais no meio do ciclo, a diferença é cobrada no dia seguinte, proporcional aos dias que faltam. Se desconectar, o valor menor vale a partir da próxima renovação.",
        },
        {
          q: "Posso cancelar quando quiser?",
          a: `Sim. O cancelamento vale ao final do ciclo de cobrança, e tudo segue funcionando até lá. Depois, a conta volta para o plano grátis, com até ${FREE_CONNECTIONS} conexões.`,
        },
      ],
      schemaDescription: `API para SaaS e agentes de IA se conectarem a ${total} plataformas: ${NATIVE_COUNT} integrações nativas de métricas de marketing, CRM e e-commerce e ${toolkits} toolkits de ação.`,
      offerDescription: `Grátis até ${FREE_CONNECTIONS} conexões ativas, sem prazo. A partir da ${FREE_CONNECTIONS + 1}ª, ${tierSentence("BRL", locale)}, por mês. Teste de ${TRIAL_DAYS} dias, sem cartão de crédito.`,
    }
  }

  return {
    title: `Reportei Connect Pricing: ${total} Platforms, Free up to ${FREE_CONNECTIONS} Connections`,
    description: `Reportei Connect is ${priceSummary("USD", locale)}. See the tiers, the price from 2 to 200 connections, and estimate yours.`,
    breadcrumb: "Pricing",
    eyebrow: "Plans and pricing",
    h1: `Connect ${total} platforms to your product, free up to ${FREE_CONNECTIONS} connections`,
    answer: `Reportei Connect is free up to ${FREE_CONNECTIONS} connections, with no end date. From the ${ordinalEn(FREE_CONNECTIONS + 1)} on, each connection costs the price of the tier it falls in: ${tierSentence("USD", locale)}, per month. The more you connect, the less you pay per connection, and there is no charge per API call. Every connection costs the same, on any of the ${NATIVE_COUNT} native integrations or the ${toolkits} toolkits. The free trial lasts ${TRIAL_DAYS} days and needs no credit card.`,
    signup: "Start free trial",
    simulate: "Estimate my price",
    tiersTitle: "Price per connection in each tier",
    tiersCopy: "Each connection is charged at the price of the tier it falls in. The first ones are free, and each tier after that costs less.",
    tierColumns: ["Tier", "US dollars", "Brazilian reais (Brazil)"],
    tierRange: (from: number, upTo: number | null) => (upTo === null ? `${from} connections or more` : `${from} to ${upTo} connections`),
    tierPrice: (currency: Currency, price: number) => (price === 0 ? "Free" : `${money(currency, price, locale)} per connection/month`),
    tiers,
    tableTitle: "What 2 to 200 connections cost",
    tableCopy: `Accounts outside Brazil pay in US dollars. Accounts in Brazil pay in reais, with the same tiers: ${tierSentence("BRL", locale)}.`,
    columns: ["Active connections", "US dollars", "Brazilian reais (Brazil)", "How the price adds up"],
    perMonth: "/month",
    freePrice: "Free",
    connections: (count: number) => `${count} connections`,
    freeRow: `Free plan, no end date: all ${total} platforms, hosted connection screen, and status webhooks`,
    rows,
    calculatorTitle: "Estimate the price for your number of connections",
    calculatorCopy: "The calculator uses the same tiers as the table above.",
    connectionTitle: "What counts as 1 connection",
    connectionLines: [
      "1 connection is 1 account of 1 of your customers connected to Connect, on a native integration or a toolkit: an Instagram profile, a Meta Ads account, a Notion workspace.",
      "A customer with Instagram, Meta Ads, and Notion adds up to 3 connections. The demo customer does not count.",
      "Billing is in advance: at renewal you pay the month for the connections you have that day. New connections mid-cycle are charged the next day, pro rata for the days left.",
    ],
    howWeBill: "How we bill",
    faqTitle: "Pricing questions",
    faq: [
      {
        q: "How much does Reportei Connect cost?",
        a: `Nothing up to ${FREE_CONNECTIONS} active connections: the free plan has no end date. From the ${ordinalEn(FREE_CONNECTIONS + 1)} on, each connection costs the price of the tier it falls in: ${tierSentence("USD", locale)}, per month. 10 connections cost ${usd(locale, monthlyPrice("USD", 10))} a month; 100 cost ${usd(locale, monthlyPrice("USD", 100))}. Accounts in Brazil pay in reais, with the same tiers: ${tierSentence("BRL", locale)}.`,
      },
      {
        q: "What counts as one connection?",
        a: "Each active account of one of your customers on Connect, on a native integration or a toolkit: an Instagram profile, a Meta Ads account, a Notion workspace. A customer with Instagram, Meta Ads, and Notion adds up to 3 connections. The demo customer does not count.",
      },
      {
        q: "Is there a charge per API call?",
        a: "No. The price depends only on the number of active connections, not on call volume.",
      },
      {
        q: "Do all integrations cost the same?",
        a: `Yes. A connection costs the same on any of the ${NATIVE_COUNT} native integrations or the ${toolkits} toolkits. What changes the price of each connection is the tier: the more connections, the less each one costs.`,
      },
      {
        q: "Is there a free trial?",
        a: `Yes. The trial lasts ${TRIAL_DAYS} days, with no credit card. When it ends, the account moves to the free plan, with no end date: with up to ${FREE_CONNECTIONS} connections, all of them keep working; with more, only ${FREE_CONNECTIONS} keep working. To use them all, you subscribe and pay for the number of connections. Nothing is deleted.`,
      },
      {
        q: "What if I connect or disconnect in the middle of the month?",
        a: "Billing is in advance. At renewal you pay the month for the connections you have that day. If you connect more mid-cycle, the difference is charged the next day, pro rata for the days left. If you disconnect, the lower price applies from the next renewal.",
      },
      {
        q: "Can I cancel at any time?",
        a: `Yes. The cancellation takes effect at the end of the billing cycle, and everything keeps working until then. After that, the account goes back to the free plan, with up to ${FREE_CONNECTIONS} connections.`,
      },
    ],
    schemaDescription: `API for SaaS products and AI agents to connect to ${total} platforms: ${NATIVE_COUNT} native marketing, CRM, and e-commerce metrics integrations and ${toolkits} action toolkits.`,
    offerDescription: `Free up to ${FREE_CONNECTIONS} active connections, with no end date. From the ${ordinalEn(FREE_CONNECTIONS + 1)} on, ${tierSentence("USD", locale)}, per month. ${TRIAL_DAYS}-day free trial with no credit card.`,
  }
}
