// /en/ayrshare-alternative
// Ayrshare figures come from ayrshare.com/pricing and ayrshare.com/docs, read on the date in UPDATED.

import { breakEven, monthlyPrice, usd } from "@/lib/pricing"
import { CONNECT, CONNECT_SOURCES, OFFER_REVIEW, UPDATED } from "@/lib/articles/connect-facts"
import type { Article } from "@/lib/articles/types"

// Monthly plans: Premium (1 profile), Launch (10 profiles), Business (30 profiles).
const AYRSHARE = { premium: 149, launch: 299, business: 599 }

// "83% lower", from the two monthly prices.
const lower = (connections: number, ayrshare: number) =>
  `${Math.round((1 - monthlyPrice("USD", connections) / ayrshare) * 100)}% lower`

const entryRatio = Math.floor(AYRSHARE.launch / monthlyPrice("USD", 10))

// Account count from which a flat Business plan (30 profiles) costs no more than the Connect.
const businessBreakEven = breakEven(() => AYRSHARE.business, 30)

export const AYRSHARE_ALTERNATIVE: Article = {
  path: "/en/ayrshare-alternative",
  partial: "ayrshareAlternative",
  title: "Compare Ayrshare and Reportei Connect on 9 Criteria (2026)",
  description:
    "Compare Ayrshare and Reportei Connect on pricing, social networks, scheduling, ad metrics, CRM data, and hosted OAuth before choosing a marketing API.",
  eyebrow: "Reportei Connect or Ayrshare",
  h1: "Compare Ayrshare and Reportei Connect on 9 Criteria",
  published: UPDATED.iso,
  updated: OFFER_REVIEW.iso,
  updatedLabel: OFFER_REVIEW.label,
  breadcrumb: [
    { name: "Reportei Connect", path: "/en" },
    { name: "Ayrshare alternative", path: "/en/ayrshare-alternative" },
  ],
  lead: [
    `**Ayrshare** is a social media API for scheduling, posting, comments, messages, and analytics on 14 networks. It starts at $${AYRSHARE.premium} a month for 1 profile, or $${AYRSHARE.launch} a month for multi-tenant products with 10 profiles. **Reportei Connect** is a broader marketing data and action API with **${CONNECT.total} platforms**: ${CONNECT.native} native metrics integrations across ads, social, CRM, and e-commerce, plus ${CONNECT.toolkits} action toolkits, free up to **${CONNECT.free} connections** and **${CONNECT.at10} with 10**.`,
    "Choose Ayrshare when your product is a dedicated multi-network social scheduler. Choose Reportei Connect when you need marketing analytics, CRM and e-commerce metrics, or a lower entry price.",
  ],
  sections: [
    {
      h2: "Side-by-side comparison: Ayrshare and Reportei Connect",
      blocks: [
        {
          table: [
            ["Criterion", "Reportei Connect", "Ayrshare"],
            ["**Primary focus**", "Marketing, ads, CRM, and e-commerce metrics, publishing, and toolkits in one API", "Social media scheduling, publishing, and social analytics"],
            ["**Platforms**", `**${CONNECT.total} platforms**: ${CONNECT.native} native metrics integrations and ${CONNECT.toolkits} action toolkits`, "**14 social networks**"],
            ["**Social publishing**", `${CONNECT.publishingCount} networks: ${CONNECT.publishing}`, "14 networks, adding X, TikTok, Bluesky, Reddit, Google Business Profile, Telegram, Snapchat, and WhatsApp"],
            ["**Post scheduling**", CONNECT.scheduling, "Yes, scheduled posts and auto-schedule queues"],
            ["**Comments and messages**", "No inbox for comments or DMs", "Yes, a comments API, and messaging for Facebook, Instagram, and X billed per active conversation"],
            ["**Ads, CRM, and e-commerce metrics**", `Yes, ${CONNECT.native} native integrations, including Meta Ads, Google Ads, TikTok Ads, GA4, HubSpot, Pipedrive, Shopify, RD Station, Kiwify, and Hotmart`, "Ads API for Meta, Google, and TikTok on Launch and above. No CRM or e-commerce integrations in its docs"],
            ["**Billing unit**", `**Active connection:** ${CONNECT.price}`, "**User profile**, with one account per network and up to 14 networks"],
            ["**Entry price for multi-tenant SaaS**", `**Free** up to ${CONNECT.free} connections, **${CONNECT.at10}** with 10`, `**$${AYRSHARE.launch}/month** (Launch, 10 profiles) or **$${AYRSHARE.business}/month** (Business, 30 profiles)`],
            ["**Free plan or trial**", CONNECT.freePlan, "28-day free trial on the Launch plan"],
          ],
        },
      ],
    },
    {
      h2: "What does Ayrshare do that Reportei Connect does not?",
      blocks: [
        {
          list: [
            `**More publishing networks:** Ayrshare publishes to X, TikTok, Bluesky, Reddit, Google Business Profile, Telegram, Snapchat, and WhatsApp, in addition to Instagram, Facebook, LinkedIn, Threads, Pinterest, and YouTube. Reportei Connect publishes to ${CONNECT.publishingCount} networks.`,
            "**A scheduling engine:** scheduled posts, auto-schedule queues, and media validation before a post goes out. With Reportei Connect, your app keeps the calendar and calls the API at publish time.",
            "**Comments, messages, and webhooks:** comment management, direct messages on Facebook, Instagram, and X, and webhooks for incoming activity from the Launch plan up.",
            "**One price per brand:** when each customer links 8 to 14 social networks under one brand, the price per profile covers all of them in one unit.",
          ],
        },
      ],
    },
    {
      h2: "What does Reportei Connect do that Ayrshare does not?",
      blocks: [
        {
          list: [
            `**CRM, e-commerce, and web analytics metrics:** Reportei Connect returns normalized metrics from ${CONNECT.native} platforms, including Meta Ads, Google Ads, TikTok Ads, GA4, Search Console, HubSpot, Pipedrive, Kommo, Shopify, WooCommerce, and Nuvemshop.`,
            `**${CONNECT.toolkits} action toolkits:** beyond social media, your app or agent can run actions in CRM, email, billing, docs, and project tools through the same API.`,
            `**An entry price more than ${entryRatio} times lower:** a multi-tenant integration on Ayrshare Launch costs $${AYRSHARE.launch} a month. Reportei Connect costs ${CONNECT.at10} with 10 connections and is free for up to ${CONNECT.free} connections, with no time limit.`,
            `**Brazilian and Latin American platforms:** metrics from ${CONNECT.latamNative}, and toolkits for ${CONNECT.latamToolkits}.`,
          ],
        },
      ],
    },
    {
      h2: "Pricing compared: per connection and per profile",
      blocks: [
        "The comparison depends on **how many accounts each customer connects**. Reportei Connect counts each connected account; Ayrshare counts each brand profile.",
        {
          table: [
            ["Scenario", "Reportei Connect", "Ayrshare", "Lower cost"],
            ["**One brand testing** (3 connected accounts)", `**${usd(3)}/mo**`, `$${AYRSHARE.premium}/mo (Premium, 1 profile)`, `**Reportei Connect** (${lower(3, AYRSHARE.premium)})`],
            ["**Early SaaS** (10 customers, 15 accounts in total)", `**${usd(15)}/mo**`, `$${AYRSHARE.launch}/mo (Launch, 10 profiles)`, `**Reportei Connect** (${lower(15, AYRSHARE.launch)})`],
            ["**Growing SaaS** (30 customers with 2 accounts each, 60 accounts)", `**${usd(60)}/mo**`, `$${AYRSHARE.business}/mo (Business, 30 profiles)`, `**Reportei Connect** (${lower(60, AYRSHARE.business)})`],
            ["**Agency SaaS** (30 customers with 10 social accounts each, 300 accounts)", `**${usd(300)}/mo**`, `$${AYRSHARE.business}/mo (Business, 30 profiles)`, `**Reportei Connect** (${lower(300, AYRSHARE.business)}). Ayrshare Business costs less from ${businessBreakEven} accounts`],
          ],
        },
        { note: `Monthly prices read on the public pages on ${UPDATED.label}. Ayrshare shows 17% off on annual billing.` },
      ],
    },
    {
      h2: "When is Ayrshare the better choice?",
      blocks: [
        {
          ordered: true,
          list: [
            "You are building a social media management or scheduling tool that must publish to **TikTok, X, Bluesky, Reddit, or Google Business Profile**.",
            "You want scheduling queues, comment and message handling, and media validation from the API vendor.",
            "Each customer links 10 to 14 social networks under one brand, which makes the most of the price per profile.",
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
            "Your product needs **web analytics, CRM, or e-commerce metrics** next to ads and social channels.",
            `You are building a **marketing agent or a SaaS MVP** and want to start free, or at **${CONNECT.at10}** for 10 connections, instead of $${AYRSHARE.launch} to $${AYRSHARE.business} a month.`,
            `Your customers connect 1 to 5 accounts each, so paying per connection (${CONNECT.price}) costs less than a tier of profiles.`,
            "You serve Brazilian or Latin American customers who use RD Station, Kiwify, Hotmart, Kommo, or Nuvemshop.",
          ],
        },
      ],
    },
  ],
  faq: [
    {
      q: "Why does Reportei Connect cost less to start than Ayrshare?",
      a: `Ayrshare sells multi-tenant plans from $${AYRSHARE.launch} a month (Launch, 10 profiles) and $${AYRSHARE.business} a month (Business, 30 profiles). Reportei Connect charges per active connection: ${CONNECT.price}. A small app pays only for the accounts it connects.`,
    },
    {
      q: "Can Reportei Connect publish to TikTok and X like Ayrshare?",
      a: `Not today. Reportei Connect publishes to ${CONNECT.publishing}. It reads metrics from ${CONNECT.native} platforms, TikTok and X included, and runs actions in ${CONNECT.toolkits} toolkits.`,
    },
    {
      q: "Does Reportei Connect schedule social media posts?",
      a: "No. Reportei Connect publishes when your app calls the API, and the calendar and queues stay in your application. Ayrshare includes scheduling.",
    },
    {
      q: "Does Ayrshare provide Meta Ads, Google Ads, or HubSpot metrics?",
      a: "Ayrshare has an Ads API for Facebook, Instagram, Google, and TikTok, with insights endpoints, on the Launch plan and above. Its docs list no CRM or e-commerce integrations such as HubSpot or Shopify. Reportei Connect returns ads, GA4, CRM, and e-commerce metrics in one format.",
    },
    {
      q: "Which API fits a marketing AI agent better?",
      a: `If the agent only schedules social posts and answers messages, Ayrshare fits well. If it needs to analyze paid media results, read CRM pipeline data and e-commerce revenue, and run actions in ${CONNECT.toolkits} toolkits, Reportei Connect covers more of the marketing stack.`,
    },
  ],
  sources: [
    { label: "Ayrshare pricing", href: "https://www.ayrshare.com/pricing/" },
    { label: "Ayrshare docs", href: "https://www.ayrshare.com/docs/introduction" },
    { label: "Ayrshare Ads API", href: "https://www.ayrshare.com/docs/apis/ads/overview" },
    { label: "Ayrshare messages API", href: "https://www.ayrshare.com/docs/apis/messages/overview" },
    ...CONNECT_SOURCES,
  ],
  trademarks: "Ayrshare is a trademark of its owner.",
}
