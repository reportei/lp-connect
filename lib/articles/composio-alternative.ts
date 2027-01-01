// /en/composio-alternative
// Composio figures come from composio.dev/pricing/platform (the developer platform plans) and docs.composio.dev,
// pricing checked on the date in OFFER_REVIEW. composio.dev/pricing shows a different product with other plans: do not mix them.

import { money, usd } from "@/lib/pricing"
import { CONNECT, CONNECT_SOURCES, OFFER_REVIEW, UPDATED } from "@/lib/articles/connect-facts"
import type { Article } from "@/lib/articles/types"

const platformRates = { label: "Composio platform pricing", href: "https://composio.dev/pricing/platform" }
const pro = { included: 100000, price: 29, credit: 29, perThousand: 0.3 }
const additionalUsage = ((120000 - pro.included) / 1000) * pro.perThousand

export const COMPOSIO_ALTERNATIVE: Article = {
  path: "/en/composio-alternative",
  partial: "composioAlternative",
  title: "Compare Composio and Reportei Connect on 9 Criteria",
  description:
    "Compare Composio and Reportei Connect across marketing metrics, toolkits, MCP, hosted OAuth, LatAm coverage, and pricing before integrating into your SaaS.",
  eyebrow: "Reportei Connect or Composio",
  h1: "Compare Composio and Reportei Connect on 9 Criteria",
  published: UPDATED.iso,
  updated: OFFER_REVIEW.iso,
  updatedLabel: OFFER_REVIEW.label,
  breadcrumb: [
    { name: "Reportei Connect", path: "/en" },
    { name: "Composio alternative", path: "/en/composio-alternative" },
  ],
  priceExample: {
    scenario: "5 connected accounts and 120,000 tool calls",
    provider: "Composio Pro",
    ourPrice: usd(5),
    theirPrice: money("USD", pro.price + Math.max(0, additionalUsage - pro.credit), "en"),
    details: `Composio Hobby stops at 100,000 calls. Pro’s $${pro.credit} credit covers the $${additionalUsage} for the next 20,000. We assume 4,000 standard in-session calls per day for 30 days, your own OAuth apps and no extras. Connect rate limits apply.`,
    source: platformRates,
  },
  lead: [
    `**Composio** is a tool-calling platform with a hosted MCP endpoint, built for AI agents, with over 2,000 toolkits listed in its docs. **Reportei Connect** is a marketing-first API for SaaS products and AI agents: normalized metrics from ${CONNECT.native} marketing, CRM, and e-commerce platforms, plus ${CONNECT.toolkits} action toolkits.`,
    "Choose Composio when you need hosted MCP across general productivity and developer apps. Choose Reportei Connect when your product depends on marketing analytics, ad reporting, social publishing, or Latin American platforms, with a fixed price per connection.",
  ],
  sections: [
    {
      h2: "What is the core difference between Composio and Reportei Connect?",
      blocks: [
        "Both handle authentication and API maintenance so your software or agent can act on your customers' accounts. The difference is **depth in marketing data against breadth in agent tooling**.",
        {
          table: [
            ["Criterion", "Reportei Connect", "Composio"],
            ["**Primary focus**", "Marketing, CRM, and e-commerce data and actions for SaaS products and AI agents", "Tool calling and hosted MCP for AI agents"],
            ["**Platform coverage**", `**${CONNECT.total} platforms**: ${CONNECT.native} native metrics integrations and ${CONNECT.toolkits} action toolkits`, "**Over 2,000 toolkits** listed in its docs"],
            ["**Normalized marketing metrics**", `Yes, one metrics format across ${CONNECT.native} ad, social, CRM, and e-commerce platforms`, "Each tool has its own input and output"],
            ["**Social publishing and ads**", `Publishes to ${CONNECT.publishing}. ${CONNECT.ads}`, "Through each app's toolkit"],
            ["**LatAm and Brazil platforms**", `Metrics from ${CONNECT.latamNative}. Toolkits for ${CONNECT.latamToolkits}`, "Check its catalog for the apps your customers use"],
            ["**MCP support**", CONNECT.mcp, "Hosted MCP endpoint for Claude, ChatGPT, and Cursor"],
            ["**Authentication**", CONNECT.auth, "Managed OAuth, or your own OAuth app when you want your brand on the consent screen"],
            ["**Billing model**", `**Per active connection:** ${CONNECT.price}. No charge per API call`, "**Per usage:** $0 Hobby with 100K tool calls a month, or $29/month Pro with $29 of usage credit and metered overage"],
            ["**Free plan**", CONNECT.freePlan, "Free Hobby plan, hard-capped at 100K tool calls a month (20K on managed apps)"],
          ],
        },
      ],
    },
    {
      h2: "What does Composio do that Reportei Connect does not?",
      blocks: [
        {
          list: [
            "**Hosted MCP:** Composio exposes a hosted MCP endpoint and per-user session URLs that plug into Claude, ChatGPT, and Cursor. Reportei Connect exposes a REST API with an OpenAPI 3.1 specification and has no hosted MCP server.",
            "**A broader catalog outside marketing:** Over 2,000 toolkits across engineering, IT, and productivity stacks such as GitHub, Jira, Linear, Slack, and Salesforce.",
            "**A permanent free plan:** the Hobby plan stays at $0 up to 100,000 tool calls a month (20,000 on managed apps) and pauses at the cap, with no surprise bill.",
            "**Published compliance:** Composio documents SOC 2 Type II and ISO 27001:2022, and lists private VPC deployment and customer-managed keys on its Enterprise plan.",
          ],
        },
      ],
    },
    {
      h2: "What does Reportei Connect do that Composio does not?",
      blocks: [
        {
          list: [
            `**Marketing metrics in one format:** reading reach, clicks, cost, conversions, or revenue across Meta Ads, Google Ads, TikTok Ads, Instagram, LinkedIn, GA4, HubSpot, and Shopify usually means mapping a different payload per platform. Reportei Connect returns the metrics of ${CONNECT.native} platforms in the same structure.`,
            `**No metering per call:** agents that poll dashboards, page through ad sets, or refresh on a schedule can use many metered calls. Reportei Connect bills by active connection only (${CONNECT.price}).`,
            `**One publishing interface:** publish to ${CONNECT.publishing} without handling each network's media rules yourself.`,
            `**Brazilian and Latin American platforms:** metrics from ${CONNECT.latamNative}, and toolkits for ${CONNECT.latamToolkits}.`,
          ],
        },
      ],
    },
    {
      h2: "How does pricing compare in real workloads?",
      blocks: [
        "The two products charge on different units: **tool calls** at Composio, **connected accounts** at Reportei Connect. Which one costs less depends on how many calls each account makes.",
        {
          table: [
            ["Scenario", "Reportei Connect", "Composio", "What decides"],
            ["**Prototype or internal test** (1 to 5 accounts, few calls)", `${CONNECT.freePlan}. ${usd(5)}/mo for 5 connections`, "**$0/mo** on Hobby, inside the monthly cap", `Both free up to ${CONNECT.free} accounts. Above that, **Composio** is free within its cap`],
            ["**Early SaaS** (10 accounts)", `**${usd(10)}/mo**, no per-call fee`, "$29/mo on Pro, plus usage above the credit", "**Composio** has the lower entry price. Connect does not change with call volume"],
            ["**Growing SaaS** (50 accounts, hourly syncs)", `**${usd(50)}/mo**, no per-call fee`, "Pro from $29/mo, including $29 of usage credit", "Your call volume per account"],
            ["**Scaling SaaS** (100 accounts)", `**${usd(100)}/mo**, no per-call fee`, "Pro from $29/mo, including $29 of usage credit", "Your call volume per account"],
            ["**Many accounts, few calls** (500 accounts, 10 calls each a month)", `${usd(500)}/mo`, "**$0/mo** on Hobby if the 5,000 calls fit its usage limits", "**Composio**, which bills calls, not accounts"],
          ],
        },
        { note: `Prices checked on ${OFFER_REVIEW.label}. Each account counts as one active Connect connection. Composio Pro includes 100K calls and $29 in credit. Additional calls cost $0.0003 each before credits. Managed apps and some execution modes have separate limits and fees.` },
      ],
    },
    {
      h2: "When is Composio the better choice?",
      blocks: [
        {
          ordered: true,
          list: [
            "You are building a general-purpose AI assistant across developer, productivity, and back-office apps such as GitHub, Jira, Gmail, Notion, and Slack.",
            "You want a hosted MCP endpoint ready today for Claude, ChatGPT, or Cursor.",
            "You have hundreds of lightly active end users who make few tool calls a month, where billing per call costs less than billing per connection.",
            "You want a permanent free plan for side projects.",
          ],
        },
      ],
    },
    {
      h2: "When is Reportei Connect the better choice?",
      blocks: [
        {
          ordered: true,
          list: [
            "Your SaaS or agent centers on **marketing analytics, ad reporting, social publishing, or agency workflows**, and you do not want to normalize Meta, Google, TikTok, and CRM data yourself.",
            "Your product runs frequent syncs, multi-step agent queries, or background reports, where billing per call would make your unit cost hard to predict.",
            `You serve customers in **Brazil or Latin America** who use ${CONNECT.latamNative}.`,
            `You want a price per connection (${CONNECT.price}) that maps to your own plans.`,
          ],
        },
      ],
    },
    {
      h2: "Can you use both together?",
      blocks: [
        "Yes. Some teams can use **Reportei Connect** for normalized marketing metrics, ad reporting, and Latin American integrations, and keep **Composio** as the MCP layer for engineering and productivity workflows such as Jira, GitHub, or Slack. They are separate APIs and do not conflict in the same backend.",
      ],
    },
  ],
  faq: [
    {
      q: "Is Reportei Connect a drop-in replacement for Composio?",
      a: `No. Composio is a broader agent tooling platform with over 2,000 toolkits and hosted MCP. Reportei Connect specializes in normalized marketing, CRM, and e-commerce metrics from ${CONNECT.native} platforms, plus ${CONNECT.toolkits} action toolkits. It replaces Composio best when your core product is marketing analytics, agency reporting, or a marketing agent.`,
    },
    {
      q: "Does Reportei Connect charge per API call like Composio?",
      a: `No. Reportei Connect bills per active connection: ${CONNECT.price}. There is no charge per API call.`,
    },
    {
      q: "Does Reportei Connect have a hosted MCP server like Composio?",
      a: `No. Reportei Connect exposes a REST API with a public OpenAPI 3.1 specification and ${CONNECT.toolkits} action toolkits that agents can call from code.`,
    },
    {
      q: "How does end-customer authentication work on each platform?",
      a: "Both give your end customers a hosted flow to authorize their accounts. In Reportei Connect, native integrations run on Reportei's approved apps and OAuth toolkits use the app you register. Composio offers managed OAuth and also accepts your own OAuth app.",
    },
    {
      q: "Which one costs less for a marketing SaaS with 50 to 100 client accounts?",
      a: `Reportei Connect costs ${usd(50)} a month for 50 connections and ${usd(100)} for 100, with no per-call fee. Composio Hobby is free within its limits. Pro starts at $29 a month and includes $29 in usage credit. The lower-cost option depends on how often your accounts sync.`,
    },
    {
      q: "Does Reportei Connect have a free plan?",
      a: `Yes. You can keep up to ${CONNECT.free} connections active for free, with no time limit.`,
    },
  ],
  sources: [
    platformRates,
    { label: "Composio toolkits", href: "https://docs.composio.dev/toolkits" },
    { label: "Composio MCP", href: "https://docs.composio.dev/docs/composio-connect" },
    { label: "Composio enterprise", href: "https://composio.dev/enterprise" },
    ...CONNECT_SOURCES,
  ],
  trademarks: "Composio is a trademark of its owner.",
}
