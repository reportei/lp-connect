// Text of the price page, /precos and /en/pricing. Every value is built from lib/pricing.ts and lib/catalog.ts:
// nothing here is a literal price. The billing rules repeat what the app's own price page says
// (resources/js/i18n/*/pricing.js in connect-app); check it before changing a sentence.
// Toolkit connections are not billed while `bill_toolkits` is off in connect-app's config/billing.php. The text says
// so ("hoje" / "today"). When that switch turns on, the app's price copy changes and these sentences change with it.

import { CATALOG_COUNT, NATIVE_COUNT, TOOLKIT_COUNT } from "@/lib/catalog"
import { formatNumber } from "@/lib/i18n"
import { PRICE_EXAMPLES, PRICING, TRIAL_DAYS, money, monthlyPrice } from "@/lib/pricing"

export type PricingLocale = "pt" | "en"

const brl = (locale: PricingLocale, value: number) => money("BRL", value, locale)
const usd = (locale: PricingLocale, value: number) => money("USD", value, locale)

export function pricingPageText(locale: PricingLocale) {
  const total = formatNumber(locale, CATALOG_COUNT)
  const toolkits = formatNumber(locale, TOOLKIT_COUNT)
  const { BRL, USD } = PRICING
  const rows = PRICE_EXAMPLES.map((connections) => ({
    connections,
    brl: brl(locale, monthlyPrice("BRL", connections)),
    usd: usd(locale, monthlyPrice("USD", connections)),
    extras: connections - BRL.included,
  }))

  if (locale === "pt") {
    return {
      title: `Veja os preços do Connect: ${total} plataformas por ${brl(locale, BRL.base)}/mês`,
      description: `O Reportei Connect custa ${brl(locale, BRL.base)} por mês com ${BRL.included} conexões e ${brl(locale, BRL.extra)} por conexão adicional. Veja a tabela de 10 a 200 conexões e simule o seu valor.`,
      breadcrumb: "Preços",
      eyebrow: "Planos e preços",
      h1: `Conecte ${total} plataformas ao seu produto a partir de ${brl(locale, BRL.base)}/mês`,
      answer: `O Reportei Connect custa ${brl(locale, BRL.base)} por mês com ${BRL.included} conexões incluídas e ${brl(locale, BRL.extra)} por mês por conexão adicional, sem cobrança por chamada de API. As ${NATIVE_COUNT} integrações nativas de métricas têm o mesmo preço por conexão. Os ${toolkits} toolkits de ação estão incluídos no plano, e hoje as conexões de toolkit não entram na contagem. O teste é de ${TRIAL_DAYS} dias, sem cartão de crédito.`,
      signup: "Começar teste grátis",
      simulate: "Simular meu valor",
      tableTitle: "Quanto custa de 10 a 200 conexões",
      tableCopy: `Contas do Brasil pagam em reais. Contas de outros países pagam em dólar: ${usd(locale, USD.base)} por mês com ${USD.included} conexões e ${usd(locale, USD.extra)} por conexão adicional.`,
      columns: ["Conexões ativas", "Em reais (Brasil)", "Em dólar (outros países)", "Como chega no valor"],
      perMonth: "/mês",
      connections: (count: number) => `${count} conexões`,
      baseRow: `Plano com ${BRL.included} conexões: todas as ${total} plataformas, tela de conexão pronta, webhooks de status e suporte`,
      extraRow: (extras: number) => `${BRL.included} do plano + ${extras} adicionais`,
      rows,
      calculatorTitle: "Simule o valor para o seu número de conexões",
      calculatorCopy: "A calculadora usa os mesmos valores da tabela acima.",
      connectionTitle: "O que conta como 1 conexão",
      connectionLines: [
        "1 conexão é 1 conta de 1 cliente seu conectada a uma integração nativa, como um perfil do Instagram ou uma conta do Meta Ads.",
        "Um cliente com Instagram, Facebook e Meta Ads soma 3 conexões.",
        "A quantidade do mês é a média diária das conexões ativas, arredondada para cima.",
      ],
      howWeBill: "Como cobramos",
      faqTitle: "Perguntas frequentes sobre o preço",
      faq: [
        {
          q: "Quanto custa o Reportei Connect?",
          a: `O plano custa ${brl(locale, BRL.base)} por mês e inclui ${BRL.included} conexões ativas. Cada conexão adicional custa ${brl(locale, BRL.extra)} por mês. Para contas de fora do Brasil, o plano custa ${usd(locale, USD.base)} por mês e cada conexão adicional, ${usd(locale, USD.extra)}.`,
        },
        {
          q: "O que conta como uma conexão?",
          a: "Para a cobrança, cada conta ativa de um cliente seu numa integração nativa vale uma conexão: um perfil do Instagram, uma conta do Meta Ads, uma conta do RD Station. Um cliente com Instagram, Facebook e Meta Ads soma 3 conexões. A quantidade do mês é a média diária, arredondada para cima.",
        },
        {
          q: "Existe cobrança por chamada de API?",
          a: "Não. O valor depende só do número de conexões ativas, não do volume de chamadas.",
        },
        {
          q: "Todas as integrações têm o mesmo preço?",
          a: `Todas as integrações nativas têm o mesmo preço por conexão. Os ${toolkits} toolkits estão incluídos no plano, e hoje as conexões de toolkit não entram na contagem cobrada.`,
        },
        {
          q: "Posso testar antes de pagar?",
          a: `Sim. O teste é de ${TRIAL_DAYS} dias, sem cartão de crédito e sem limite de clientes ou conexões. Quando ele termina, a API para de responder até a assinatura, e nada é apagado.`,
        },
        {
          q: "Posso cancelar quando quiser?",
          a: "Sim. O cancelamento vale ao final do ciclo de cobrança, e tudo segue funcionando até lá.",
        },
      ],
      schemaDescription: `API para SaaS e agentes de IA se conectarem a ${total} plataformas: ${NATIVE_COUNT} integrações nativas de métricas de marketing, CRM e e-commerce e ${toolkits} toolkits de ação.`,
      offerDescription: `Inclui ${BRL.included} conexões ativas por mês. Cada conexão adicional custa ${brl(locale, BRL.extra)} por mês. Teste de ${TRIAL_DAYS} dias, sem cartão de crédito.`,
    }
  }

  return {
    title: `See Reportei Connect Pricing: ${total} Platforms From ${usd(locale, USD.base)}/mo`,
    description: `Reportei Connect costs ${usd(locale, USD.base)} per month with ${USD.included} connections and ${usd(locale, USD.extra)} per extra connection. See the price from 10 to 200 connections and estimate yours.`,
    breadcrumb: "Pricing",
    eyebrow: "Plans and pricing",
    h1: `Connect ${total} platforms to your product starting at ${usd(locale, USD.base)}/month`,
    answer: `Reportei Connect costs ${usd(locale, USD.base)} per month with ${USD.included} connections included and ${usd(locale, USD.extra)} per month for each additional connection, with no charge per API call. The ${NATIVE_COUNT} native metrics integrations all cost the same per connection. The ${toolkits} action toolkits are included in the plan, and toolkit connections are not counted today. The free trial lasts ${TRIAL_DAYS} days and needs no credit card.`,
    signup: "Start free trial",
    simulate: "Estimate my price",
    tableTitle: "What 10 to 200 connections cost",
    tableCopy: `Accounts outside Brazil pay in US dollars. Accounts in Brazil pay in reais: ${brl(locale, BRL.base)} per month with ${BRL.included} connections and ${brl(locale, BRL.extra)} per extra connection.`,
    columns: ["Active connections", "US dollars", "Brazilian reais (Brazil)", "How the price adds up"],
    perMonth: "/month",
    connections: (count: number) => `${count} connections`,
    baseRow: `Plan with ${USD.included} connections: all ${total} platforms, hosted connection screen, status webhooks, and support`,
    extraRow: (extras: number) => `${USD.included} in the plan + ${extras} extra`,
    rows,
    calculatorTitle: "Estimate the price for your number of connections",
    calculatorCopy: "The calculator uses the same prices as the table above.",
    connectionTitle: "What counts as 1 connection",
    connectionLines: [
      "1 connection is 1 account of 1 of your customers connected to a native integration, such as an Instagram profile or a Meta Ads account.",
      "A customer with Instagram, Facebook, and Meta Ads adds up to 3 connections.",
      "The month's quantity is the daily average of active connections, rounded up.",
    ],
    howWeBill: "How we bill",
    faqTitle: "Pricing questions",
    faq: [
      {
        q: "How much does Reportei Connect cost?",
        a: `The plan costs ${usd(locale, USD.base)} per month and includes ${USD.included} active connections. Each additional connection costs ${usd(locale, USD.extra)} per month. Accounts in Brazil pay ${brl(locale, BRL.base)} per month and ${brl(locale, BRL.extra)} per additional connection.`,
      },
      {
        q: "What counts as one connection?",
        a: "For billing, each active account of one of your customers on a native integration counts as one connection: an Instagram profile, a Meta Ads account, a HubSpot account. A customer with Instagram, Facebook, and Meta Ads adds up to 3 connections. The month's quantity is the daily average, rounded up.",
      },
      {
        q: "Is there a charge per API call?",
        a: "No. The price depends only on the number of active connections, not on call volume.",
      },
      {
        q: "Do all integrations cost the same?",
        a: `All native integrations cost the same per connection. The ${toolkits} toolkits are included in the plan, and toolkit connections are not counted toward the bill today.`,
      },
      {
        q: "Is there a free trial?",
        a: `Yes. The trial lasts ${TRIAL_DAYS} days, with no credit card and no limit on customers or connections. When it ends, the API stops responding until you subscribe, and nothing is deleted.`,
      },
      {
        q: "Can I cancel at any time?",
        a: "Yes. The cancellation takes effect at the end of the billing cycle, and everything keeps working until then.",
      },
    ],
    schemaDescription: `API for SaaS products and AI agents to connect to ${total} platforms: ${NATIVE_COUNT} native marketing, CRM, and e-commerce metrics integrations and ${toolkits} action toolkits.`,
    offerDescription: `Includes ${USD.included} active connections per month. Each additional connection costs ${usd(locale, USD.extra)} per month. ${TRIAL_DAYS}-day free trial with no credit card.`,
  }
}
