// /en/guides/unified-marketing-apis
// Every competitor figure comes from that vendor's own site, read on the date in UPDATED. Re-check the pages in
// `sources` before changing a number, and move the date when you do.

import { usd } from "@/lib/pricing"
import { CONNECT, CONNECT_SOURCES, OFFER_REVIEW, UPDATED } from "@/lib/articles/connect-facts"
import type { Article } from "@/lib/articles/types"

// Zernio's graduated ruler: 2 accounts free, then $6 up to 10, $3 up to 100 and $1 above.
export function zernioPrice(accounts: number) {
  return (
    Math.max(0, Math.min(accounts, 10) - 2) * 6 +
    Math.max(0, Math.min(accounts, 100) - 10) * 3 +
    Math.max(0, accounts - 100)
  )
}

const z = (accounts: number) => `$${zernioPrice(accounts)}/mo`

export const UNIFIED_APIS_GUIDE: Article = {
  path: "/en/guides/unified-marketing-apis",
  partial: "unifiedApisGuide",
  title: "Compare 8 Unified Marketing & Data APIs Before You Build",
  description:
    "Compare Reportei Connect, Composio, Zernio, Unified.to, Ayrshare, Windsor.ai, Supermetrics API, and Peliqan on coverage, OAuth, pricing, and AI agent fit.",
  eyebrow: "Guide",
  h1: "Compare 8 Unified Marketing & Data APIs Before You Build",
  published: UPDATED.iso,
  updated: OFFER_REVIEW.iso,
  updatedLabel: OFFER_REVIEW.label,
  breadcrumb: [
    { name: "Reportei Connect", path: "/en" },
    { name: "Unified marketing APIs", path: "/en/guides/unified-marketing-apis" },
  ],
  lead: [
    "There is no single best unified marketing API for every product. The right choice depends on three things: whether your app needs to **read normalized marketing metrics**, **run actions** (publish posts, manage ads, call tools) or **land data in a warehouse**, and whether your **end customers** connect their own accounts from inside your product.",
    `This guide compares eight options side by side: **Reportei Connect**, **Composio**, **Zernio**, **Unified.to**, **Ayrshare**, **Windsor.ai**, **Supermetrics API**, and **Peliqan**. Every capability and price was read on each vendor's public pages on ${UPDATED.label}. We ran no load benchmarks, and we say where each competitor fits better than Reportei Connect.`,
  ],
  sections: [
    {
      h2: "What is a unified marketing API?",
      blocks: [
        "A unified marketing API is one integration layer that handles authentication, endpoints, and data formats across ad networks, social platforms, CRMs, and analytics tools. Instead of building and maintaining a connector and an app review for Meta, Google, LinkedIn, and TikTok separately, your SaaS product or AI agent calls one API.",
      ],
    },
    {
      h2: "Side-by-side comparison of 8 unified marketing and data APIs",
      blocks: [
        {
          wide: true,
          table: [
            ["Platform", "Primary focus", "Marketing metrics", "Social publishing", "Actions and agents", "End-customer connection", "Starting public price", "Free trial or tier"],
            [
              "**Reportei Connect**",
              "Marketing metrics and actions inside SaaS products and AI agents",
              `Yes, ${CONNECT.native} native integrations in one format`,
              `Yes, ${CONNECT.publishingCount} networks`,
              `${CONNECT.toolkits} toolkits, plus ad creation on Meta, Google, TikTok, LinkedIn, Pinterest, and ChatGPT Ads`,
              "Hosted connection screen",
              `**${CONNECT.priceShort}**`,
              CONNECT.freePlan,
            ],
            [
              "**Composio**",
              "Tool calling and MCP for AI agents",
              "Through each app's tools",
              "Through each app's tools",
              "1,841 toolkits listed in its docs, hosted MCP",
              "Managed OAuth or your own app",
              "**$0** Hobby, **$29/mo** Pro plus usage (developer platform)",
              "Free Hobby plan with 100K tool calls a month",
            ],
            [
              "**Zernio**",
              "Social publishing, inbox, messaging, and ads",
              "Social and ads analytics",
              "Yes, 12 networks listed in its docs",
              "Hosted MCP, inbox, messaging, and ads endpoints",
              "Hosted connection flow",
              "**$0** for 2 accounts, then **$6, $3, and $1** per account",
              "Free for 2 accounts, no card",
            ],
            [
              "**Unified.to**",
              "Real-time, pass-through unified API across 42 categories",
              "Advertising and marketing categories",
              "Not its focus",
              "Unified MCP",
              "Embedded authorization component",
              "**$750+/mo** (Grow, 750K API calls)",
              "30-day Test tier, 10K calls, non-production",
            ],
            [
              "**Ayrshare**",
              "Social media posting, scheduling, and analytics",
              "Social analytics, plus an ads API for Meta, Google, and TikTok",
              "Yes, 14 networks",
              "Comments, messages, and webhooks",
              "Profile linking, one account per network",
              "**$149/mo** (1 profile) or **$299/mo** (10 profiles)",
              "28-day trial on Launch",
            ],
            [
              "**Windsor.ai**",
              "Marketing data connectors for BI, sheets, and warehouses",
              "Yes, 375+ sources",
              "No",
              "MCP server and ad actions from chat",
              "Authorization links tied to your Windsor team",
              "**$0** (1 source) or **$19 to $23/mo** Basic",
              "Free plan with 1 source and 1 account",
            ],
            [
              "**Supermetrics API**",
              "Marketing data pipeline into BI tools and warehouses",
              "Yes",
              "No",
              "MCP server, data extraction",
              "Connections inside your Supermetrics team",
              "Plans from **$59/mo**; the pricing table lists API access under Enterprise",
              "14-day free trial",
            ],
            [
              "**[Peliqan](https://peliqan.io)**",
              "All-in-one data platform with a built-in warehouse and MCP",
              "Yes, 300+ connectors",
              "No, data and writeback focus",
              "MCP server for Claude and ChatGPT",
              "Connections inside your data workspace",
              "**$85/mo** per data source (12-month contract)",
              "14-day free trial, no card",
            ],
          ],
        },
      ],
    },
    {
      h2: "How pricing compares at 10, 50, and 100 connected accounts",
      blocks: [
        `Pricing units differ across this category: per connection, per profile, per API call, or per data source. The table estimates the monthly cost for a product that connects **10, 50, and 100 end-customer accounts**, from the public pricing pages read on ${UPDATED.label}.`,
        {
          wide: true,
          table: [
            ["Platform", "Billing unit", "10 accounts", "50 accounts", "100 accounts", "What to know"],
            [
              "**Reportei Connect**",
              "Active connection",
              `**${usd(10)}/mo**`,
              `**${usd(50)}/mo**`,
              `**${usd(100)}/mo**`,
              `Free up to ${CONNECT.free}, then ${CONNECT.tiers}. Native integrations and toolkits cost the same, no charge per API call`,
            ],
            [
              "**Zernio**",
              "Connected account, graduated",
              `**${z(10)}** (2 free, 8 at $6)`,
              `**${z(50)}**`,
              `**${z(100)}**`,
              "Drops to $1 per account above 100. Sent messages above 10,000 a month and managed ads above 500 are billed separately",
            ],
            [
              "**Ayrshare**",
              "User profile, up to 14 networks each",
              "**$299/mo** (Launch, 10 profiles)",
              "**$599 to about $779/mo** (Business)",
              "**$599 to about $1,228/mo** (Business)",
              "Business includes 30 profiles and charges $8.99 per extra profile up to 100. The total depends on how many accounts each customer links to one profile",
            ],
            [
              "**Unified.to**",
              "API calls per month",
              "**$750+/mo** (Grow)",
              "**$750+/mo**",
              "**$750+/mo**",
              "Grow includes 750,000 calls, then $1 per 1,000. The floor is high for an early product",
            ],
            [
              "**Composio**",
              "Plan plus metered tool calls",
              "**$0** within Hobby limits or **$29/mo** on Pro plus usage above the credit",
              "**$0** within Hobby limits or **$29/mo** on Pro plus usage above the credit",
              "**$0** within Hobby limits or **$29/mo** on Pro plus usage above the credit",
              "Cost follows how often your agents call tools ($0.0003 per call above 100K, plus managed app fees), not the number of accounts",
            ],
          ],
        },
        {
          note: "Windsor.ai, Supermetrics API, and Peliqan are priced by data source, destination, or plan for analytics teams, so a per-account comparison depends on how you set up sources and users.",
        },
      ],
    },
    {
      h2: "A closer look at each API",
      blocks: [
        { h3: "1. Reportei Connect" },
        {
          list: [
            `**What it does:** One API for SaaS products and AI agents to read normalized metrics from ${CONNECT.native} marketing, CRM, and e-commerce platforms, publish posts, create ads on Meta, Google, TikTok, LinkedIn, Pinterest, and ChatGPT Ads, and run actions in ${CONNECT.toolkits} more apps through toolkits. That is **${CONNECT.total} platforms** in one plan.`,
            `**Best for:** SaaS products, agency platforms, and vertical AI agents that embed their customers' marketing accounts and want a predictable price per connection. It also covers platforms common in Brazil and Latin America: metrics from ${CONNECT.latamNative}, and toolkits for ${CONNECT.latamToolkits}.`,
            "**Known limits:** No unified inbox for comments and DMs, no SMS or voice, no post scheduling queue, and no hosted MCP server.",
            `**Docs:** [developers.reportei.com/en/connect](${CONNECT.docs})`,
          ],
        },
        { h3: "2. Composio" },
        {
          list: [
            "**What it does:** A tool-calling platform and MCP endpoint that lets AI agents authenticate and run actions across a catalog of 1,841 toolkits.",
            "**Best for:** Teams building general-purpose agents that need MCP out of the box, SDKs for agent frameworks, and a free Hobby plan to prototype.",
            "**Known limits:** Each tool has its own input and output, so there is no shared marketing metrics format. Agents that call tools often pay metered usage above the plan.",
            "**Site:** [composio.dev](https://composio.dev)",
          ],
        },
        { h3: "3. Zernio" },
        {
          list: [
            "**What it does:** A developer API and hosted MCP for social publishing and scheduling, a unified inbox for comments, DMs, and reviews, messaging through WhatsApp, SMS, and voice, and ads management.",
            "**Best for:** Social media tools and agents whose main job is publishing, scheduling, and answering messages, especially above 200 accounts, where most accounts cost $1.",
            "**Known limits:** Built around social, messaging, and ads operations. RD Station, Hotmart, Kiwify, and Kommo are not in its platform list.",
            "**Docs:** [docs.zernio.com](https://docs.zernio.com)",
          ],
        },
        { h3: "4. Unified.to" },
        {
          list: [
            "**What it does:** A real-time, pass-through unified API that stores no customer records, across 42 categories such as CRM, ATS, HRIS, accounting, advertising, and marketing.",
            "**Best for:** B2B SaaS platforms that need several categories beyond marketing under one vendor and want no customer data kept at rest.",
            "**Known limits:** Production plans start at $750 a month, which is steep for an early product or a marketing-only use case.",
            "**Site:** [unified.to](https://unified.to)",
          ],
        },
        { h3: "5. Ayrshare" },
        {
          list: [
            "**What it does:** A social media API for posting, scheduling, comments, messages, and analytics on 14 networks, with user profiles for multi-tenant products.",
            "**Best for:** Products where each customer manages a full set of social profiles and scheduling plus post analytics are the core feature.",
            "**Known limits:** Multi-tenant plans start at $299 a month (Launch). The scope stays on social networks and ads, with no CRM or e-commerce integrations in its docs.",
            "**Docs:** [ayrshare.com/docs](https://www.ayrshare.com/docs)",
          ],
        },
        { h3: "6. Windsor.ai" },
        {
          list: [
            "**What it does:** Connectors that send data from 375+ marketing sources to Google Sheets, Looker Studio, Power BI, BigQuery, and Snowflake, with an MCP server for AI tools.",
            "**Best for:** Agencies and marketing teams that centralize reporting in BI tools or spreadsheets at a low entry price.",
            "**Known limits:** Built for analytics destinations, not as an API your product calls on behalf of each end customer.",
            "**Site:** [windsor.ai](https://windsor.ai)",
          ],
        },
        { h3: "7. Supermetrics API" },
        {
          list: [
            "**What it does:** A marketing data pipeline with a Marketing Data API, a Platform API, and an MCP server, next to connectors for BI tools and warehouses.",
            "**Best for:** Analytics teams and larger companies that already run on Supermetrics and want governed data extraction.",
            "**Known limits:** No social publishing. Its pricing table lists API access under Enterprise, while the API page says it comes with every subscription, so confirm with their team before you plan around it.",
            "**Site:** [supermetrics.com/products/api](https://supermetrics.com/products/api)",
          ],
        },
        { h3: "8. [Peliqan](https://peliqan.io)" },
        {
          list: [
            "**What it does:** An all-in-one data platform with **300+ connectors** for apps and databases, custom connectors delivered within 2 weeks, a **built-in data warehouse** or your own (Snowflake, BigQuery, Redshift, SQL Server, Microsoft Fabric), and an **MCP server** that brings governed business data to Claude and ChatGPT.",
            "**Best for:** Teams and SaaS companies that want marketing data in one warehouse next to CRM, ERP, and finance data, ready for BI tools and AI agents. Its customers include OdooExperts, Aikido, and Aviapartner.",
            "**Pricing and trial:** The Connect plan starts at **$85 a month per data source** on a 12-month contract, with a **14-day free trial** and no credit card.",
            "**Known limits:** Built as a full data stack with a warehouse, not as a per-connection API embedded in a consumer or small business app.",
            "**Site and docs:** [peliqan.io](https://peliqan.io) and [help.peliqan.io](https://help.peliqan.io)",
          ],
        },
      ],
    },
    {
      h2: "Which API should you choose for your use case?",
      blocks: [
        {
          list: [
            `**A SaaS reporting, analytics, or marketing agent product with 10 to 200 customer accounts:** start with **Reportei Connect** (metrics from ${CONNECT.native} platforms in one format, ${CONNECT.toolkits} toolkits, hosted connection screen, free up to ${CONNECT.free} connections).`,
            "**A social scheduler with a unified inbox, WhatsApp, or SMS:** choose **Zernio**, or **Ayrshare** if you want profiles that bundle up to 14 networks.",
            "**A general AI agent across developer and productivity apps, with MCP ready:** choose **Composio**.",
            "**An internal marketing data warehouse with an MCP layer over business data:** choose **Peliqan**, or **Windsor.ai** or **Supermetrics** if you only need marketing data in a BI tool you already use.",
            "**A B2B SaaS that spans ATS, HRIS, CRM, and ads and must store no customer data:** choose **Unified.to**.",
          ],
        },
      ],
    },
    {
      h2: "When should you integrate with the official APIs directly?",
      blocks: [
        "Skip the unified layer when your product needs only **one or two platforms**, depends on a platform-specific feature from day one, and your team has the time to handle Meta App Review, Google Ads API access levels, version sunsets, and token refresh in-house.",
      ],
    },
  ],
  faq: [
    {
      q: "What is the difference between a unified marketing API and a marketing ETL tool?",
      a: "A unified marketing API, such as Reportei Connect, Zernio, or Unified.to, gives your end customers a way to connect their own accounts inside your product and gives your code endpoints to call on their behalf. A marketing ETL tool, such as Windsor.ai, Supermetrics, or Peliqan, is built mainly to sync marketing and business data into spreadsheets, BI dashboards, or a data warehouse.",
    },
    {
      q: "Do I still need my own Meta App Review when I use a unified marketing API?",
      a: "It depends on the vendor and the integration. In Reportei Connect, the native integrations run on Reportei's approved apps, so your customers connect without your own review. OAuth toolkits use the app you register. Composio and Unified.to also let you bring your own OAuth app when you want your brand on the consent screen.",
    },
    {
      q: "Which unified marketing API costs less for 10 to 100 customer connections?",
      a: `On public pricing read on ${UPDATED.label}, Reportei Connect is free for ${CONNECT.free} connections and costs ${usd(10)} a month for 10, ${usd(50)} for 50, and ${usd(100)} for 100, with no add-ons. Zernio is free for 2 accounts and costs $${zernioPrice(10)} a month at 10 accounts, $${zernioPrice(50)} at 50, and $${zernioPrice(100)} at 100, before metered add-ons. Composio Hobby is free within its limits. Pro starts at $29 a month with $29 of usage credit.`,
    },
    {
      q: "Which unified API covers Brazilian and Latin American marketing platforms?",
      a: `Reportei Connect reads metrics from ${CONNECT.latamNative}, and reaches ${CONNECT.latamToolkits} through toolkits. Check each vendor's catalog for the platforms your customers use.`,
    },
    {
      q: "Can AI agents like Claude or ChatGPT use these APIs?",
      a: `Yes. Composio, Zernio, Unified.to, Windsor.ai, Supermetrics, and Peliqan offer MCP servers. Reportei Connect has no hosted MCP server: it exposes a REST API with a public OpenAPI 3.1 specification and ${CONNECT.toolkits} toolkits that an agent can call as tools.`,
    },
    {
      q: "Should I store marketing data in a warehouse before giving it to an AI agent?",
      a: "For internal questions that join ERP, finance, CRM, and ad spend history, landing the data in a governed warehouse first, with a platform like Peliqan, protects API rate limits and keeps queries accurate. For a customer-facing feature that fetches live metrics or runs actions for many client accounts, an embedded unified API is simpler to run.",
    },
    {
      q: "How can I evaluate these APIs without an annual contract?",
      a: `Test your two main workflows on a free tier or trial. Reportei Connect is free for up to ${CONNECT.free} connections, with no time limit. Composio has a free Hobby plan. Zernio is free for 2 accounts. Peliqan has a 14-day trial with no credit card. Unified.to has a 30-day Test tier for non-production use.`,
    },
  ],
  sources: [
    ...CONNECT_SOURCES,
    { label: "Composio platform pricing", href: "https://composio.dev/pricing/platform" },
    { label: "Composio toolkits", href: "https://docs.composio.dev/toolkits" },
    { label: "Zernio pricing", href: "https://zernio.com/pricing" },
    { label: "Zernio platforms", href: "https://docs.zernio.com/platforms" },
    { label: "Unified.to pricing", href: "https://unified.to/pricing" },
    { label: "Ayrshare pricing", href: "https://www.ayrshare.com/pricing/" },
    { label: "Ayrshare docs", href: "https://www.ayrshare.com/docs" },
    { label: "Windsor.ai pricing", href: "https://windsor.ai/pricing/" },
    { label: "Supermetrics API", href: "https://supermetrics.com/products/api" },
    { label: "Supermetrics pricing", href: "https://supermetrics.com/pricing" },
    { label: "Peliqan", href: "https://peliqan.io" },
    { label: "Peliqan pricing", href: "https://peliqan.io/pricing" },
  ],
  trademarks: "All product names belong to their respective owners.",
}
