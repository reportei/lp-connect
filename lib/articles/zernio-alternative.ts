// /en/zernio-alternative
// Zernio figures come from zernio.com/pricing and docs.zernio.com, pricing checked on the date in OFFER_REVIEW. The price table is
// calculated from the two rulers, so it follows a price change on either side.

import { money, monthlyPrice, usd } from "@/lib/pricing"
import { CONNECT, CONNECT_SOURCES, OFFER_REVIEW, UPDATED } from "@/lib/articles/connect-facts"
import { zernioPrice } from "@/lib/articles/unified-marketing-apis"
import type { Article } from "@/lib/articles/types"

const z = (accounts: number) => `$${new Intl.NumberFormat("en-US").format(zernioPrice(accounts))}`
const connect = (accounts: number) => monthlyPrice("USD", accounts)
const percentLower = (low: number, high: number) => `${Math.round((1 - low / high) * 100)}% lower`

// The English and Portuguese pages say both rulers charge the same per account. If either ruler changes, the
// build stops here instead of publishing that claim.
export const SAME_ACCOUNT_PRICE = Array.from({ length: 1000 }, (_, i) => i + 1).every(
  (accounts) => connect(accounts) === zernioPrice(accounts),
)
if (!SAME_ACCOUNT_PRICE) {
  throw new Error("Reportei Connect and Zernio no longer charge the same per account: rewrite the price claims in lib/articles/zernio-alternative.ts and lib/alternativas.ts")
}

function row(accounts: number) {
  const ours = connect(accounts)
  const theirs = zernioPrice(accounts)
  const winner =
    ours === theirs
      ? "**Same price**"
      : ours < theirs
        ? `**Reportei Connect** (${percentLower(ours, theirs)})`
        : `**Zernio** (${theirs === 0 ? "free tier" : percentLower(theirs, ours)})`
  return [`**${accounts} accounts**`, `${usd(accounts)}/mo`, theirs === 0 ? "$0/mo" : `${z(accounts)}/mo`, winner]
}


const managedAds = { included: 500, price: 0.01, sample: 5000 }
const adFee = (managedAds.sample - managedAds.included) * managedAds.price
const adRates = { label: "Zernio ad pricing", href: "https://docs.zernio.com/pricing/ads" }

export const ZERNIO_ALTERNATIVE: Article = {
  path: "/en/zernio-alternative",
  partial: "zernioAlternative",
  title: "Compare Zernio and Reportei Connect on 9 Criteria",
  description:
    "Compare Zernio and Reportei Connect on pricing from 10 to 500 accounts, marketing metrics, publishing, inbox, MCP, and LatAm integrations before you build.",
  eyebrow: "Reportei Connect or Zernio",
  h1: "Compare Zernio and Reportei Connect on 9 Criteria",
  published: UPDATED.iso,
  updated: OFFER_REVIEW.iso,
  updatedLabel: OFFER_REVIEW.label,
  breadcrumb: [
    { name: "Reportei Connect", path: "/en" },
    { name: "Zernio alternative", path: "/en/zernio-alternative" },
  ],
  priceExample: {
    scenario: "10 Meta Ads accounts with 5,000 active ads",
    provider: "Zernio",
    ourPrice: usd(10),
    theirPrice: money("USD", zernioPrice(10) + adFee, "en"),
    details: `Both charge ${usd(10)} for 10 connections. Zernio includes the first ${managedAds.included} active ads, then charges $${managedAds.price} per ad, adding ${money("USD", adFee, "en")}. This assumes one team, a separate login and profile per client, and ads synced and running all month. Excludes ad spend.`,
    source: adRates,
  },
  lead: [
    `**Zernio** (formerly Late) is a developer API and hosted MCP built around social publishing on 12 networks, a unified inbox, messaging through WhatsApp, SMS, and voice, and ads management. **Reportei Connect** is a marketing API built around **normalized metrics from ${CONNECT.native} marketing, CRM, and e-commerce platforms**, plus **${CONNECT.toolkits} action toolkits**, social publishing, and ad creation on Meta, Google, TikTok, LinkedIn, Pinterest, and ChatGPT Ads.`,
    "Choose Zernio when you need a unified inbox, SMS or voice, post scheduling, or hosted MCP today. Choose Reportei Connect when you need marketing, CRM, and e-commerce analytics across channels, Latin American platforms, or a bill made only of connected accounts. Both charge the same per account.",
  ],
  sections: [
    {
      h2: "Side-by-side comparison: Zernio and Reportei Connect",
      blocks: [
        {
          table: [
            ["Criterion", "Reportei Connect", "Zernio"],
            ["**Primary focus**", `Normalized marketing, CRM, and e-commerce metrics, publishing, and ${CONNECT.toolkits} toolkits`, "Social publishing, unified inbox, messaging, blogs, and ads"],
            ["**Integrations**", `**${CONNECT.total} platforms**: ${CONNECT.native} native metrics integrations and ${CONNECT.toolkits} action toolkits`, "Integrations across social, messaging, blogs, ads, and CRM"],
            ["**Social publishing**", `${CONNECT.publishingCount} networks: ${CONNECT.publishing}`, "12 networks, adding TikTok, X, Bluesky, Google Business Profile, Reddit, and Snapchat"],
            ["**Scheduling and queues**", CONNECT.scheduling, "Yes, unlimited posts, queues, threads, first comments, and a calendar"],
            ["**Inbox, WhatsApp, SMS, and voice**", "Sends WhatsApp messages through the WhatsApp toolkit. No unified inbox, SMS or voice", "Yes: DMs, comments, reviews, email, WhatsApp, Telegram, SMS, RCS, and voice"],
            ["**CRM, e-commerce, and analytics metrics**", `Yes, ${CONNECT.native} native integrations, including HubSpot, Pipedrive, Kommo, Shopify, WooCommerce, GA4, Search Console, RD Station, Kiwify, and Hotmart`, "Social and ads analytics. Lists CRM integrations (HubSpot, Salesforce, HighLevel) and blog publishing (WordPress, Shopify, Wix, Webflow)"],
            ["**Hosted MCP server**", CONNECT.mcp, "Yes, at mcp.zernio.com"],
            ["**LatAm and Brazil platforms**", `Metrics from ${CONNECT.latamNative}. Toolkits for ${CONNECT.latamToolkits}`, "RD Station, Hotmart, Kiwify, and Kommo are not in its platform list"],
            ["**Price from 10 to 100 accounts**", `**${usd(10)} to ${usd(100)} a month** (${CONNECT.free} free, then ${CONNECT.tiers}). No charge per API call`, `**${z(10)} to ${z(100)} a month** (2 free, $6 from 3 to 10, $3 from 11 to 100, $1 above). Sent messages and managed ads above the allowance cost extra`],
          ],
        },
      ],
    },
    {
      h2: "What does Zernio do that Reportei Connect does not?",
      blocks: [
        {
          list: [
            "**A unified inbox:** Zernio brings DMs, comments, reviews, and email (Google, Microsoft, IMAP) into one stream. Reportei Connect has no inbox or DM layer.",
            "**Messaging and telecom channels:** WhatsApp, Telegram, Discord, iMessage, LINE, WeChat, SMS and MMS, RCS, and phone numbers with voice, paid from a prepaid balance.",
            "**More publishing networks and scheduling queues:** publishing and scheduling on 12 social networks, including TikTok, X, Bluesky, and Google Business Profile, plus blogs on WordPress, Shopify, Wix, and Webflow.",
            "**A hosted MCP server:** an MCP endpoint at mcp.zernio.com for Claude, ChatGPT, and Cursor.",
            "**Ads management on more networks:** Zernio lists Meta, Google, TikTok, LinkedIn, X, Pinterest, Reddit, Microsoft, and Amazon Ads, among others. Reportei Connect creates ads on Meta Ads, Google Ads, TikTok Ads, LinkedIn Ads, Pinterest Ads, and ChatGPT Ads.",
          ],
        },
      ],
    },
    {
      h2: "What does Reportei Connect do that Zernio does not?",
      blocks: [
        {
          list: [
            `**Normalized metrics across the marketing stack:** Reportei Connect returns metrics in one format from ${CONNECT.native} platforms, including Meta Ads, Google Ads, TikTok Ads, GA4, Google Search Console, HubSpot, Pipedrive, Kommo, Shopify, WooCommerce, and Nuvemshop.`,
            `**${CONNECT.toolkits} action toolkits beyond social:** the same API connects your product or agent to business, CRM, billing, and productivity apps.`,
            "**No metered add-ons on top of the account price:** both APIs charge the same per connected account. Zernio also bills sent messages above 10,000 a month and managed ads above 500; Reportei Connect has no charge per API call, message, or ad.",
            `**Brazilian and Latin American platforms, with billing in reais:** metrics from ${CONNECT.latamNative}, toolkits for ${CONNECT.latamToolkits}, billing in BRL for accounts in Brazil (${CONNECT.brl}), and support in Portuguese.`,
          ],
        },
      ],
    },
    {
      h2: "Cost from 2 to 500 connected accounts",
      blocks: [
        `The monthly base cost on both public pricing pages, read on ${OFFER_REVIEW.label}. Zernio's metered add-ons are left out: sent messages above 10,000 a month, managed ads above 500, and telecom usage.`,
        {
          numeric: true,
          table: [
            ["Connected accounts", "Reportei Connect", "Zernio, account fees", "Lower cost"],
            ...[2, 10, 50, 100, 200, 500].map(row),
          ],
        },
        { note: "Both services apply each rate only to accounts in that tier." },
      ],
    },
    {
      h2: "When is Zernio the better choice?",
      blocks: [
        {
          ordered: true,
          list: [
            "Your product needs a **unified inbox for DMs and comments, WhatsApp, SMS, RCS, or voice**, or publishing to **TikTok, X, Bluesky, WordPress, or Webflow**.",
            "You need a **hosted MCP server** with write access today.",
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
            `Your SaaS or agent needs **normalized metrics across ads, social, analytics, CRM, and e-commerce** (${CONNECT.native} native integrations), not only social posting and messaging.`,
            `You want **${CONNECT.toolkits} action toolkits** next to marketing data in the same API.`,
            "You want the account price to be the whole bill, with no metering per message or per active ad.",
            `You need Brazilian and Latin American platforms (${CONNECT.latamNative}) or billing in BRL.`,
          ],
        },
      ],
    },
    {
      h2: "Can you use both Zernio and Reportei Connect?",
      blocks: [
        "Yes. A product that combines **a social inbox and scheduling** with **marketing and CRM reporting** can use Zernio for DMs, WhatsApp, and queues, and Reportei Connect for normalized ads, GA4, CRM, and e-commerce analytics.",
      ],
    },
  ],
  faq: [
    {
      q: "Is Reportei Connect cheaper than Zernio?",
      a: `On account fees, they cost the same: both are free up to 2 accounts and charge $6, $3, and $1 per account in the same bands (${usd(10)} a month at 10 accounts, ${usd(50)} at 50, ${usd(100)} at 100). The difference is what comes on top: Zernio meters sent messages above 10,000 a month and managed ads above 500, and Reportei Connect has no charge per API call.`,
    },
    {
      q: "Does Reportei Connect support WhatsApp, SMS, or a unified DM inbox like Zernio?",
      a: `It has no inbox, SMS, or phone numbers. Reportei Connect focuses on marketing, CRM, and e-commerce metrics from ${CONNECT.native} platforms, publishing to ${CONNECT.publishingCount} networks, ad creation on Meta, Google, TikTok, LinkedIn, Pinterest, and ChatGPT Ads, and ${CONNECT.toolkits} action toolkits, one of which sends WhatsApp messages. For unified inboxes, DMs, SMS, or voice, Zernio is built for that.`,
    },
    {
      q: "Does Reportei Connect schedule social media posts?",
      a: `No. Reportei Connect publishes to ${CONNECT.publishing} when your app calls the API, and the calendar and queues stay in your application. Zernio includes scheduling queues.`,
    },
    {
      q: "Does Zernio integrate with RD Station, Hotmart, Kiwify, or Kommo?",
      a: "They are not in Zernio's platform list, which covers social, messaging, blog, ads, and some CRM integrations. Reportei Connect reads metrics from those four platforms, among others used in Brazil and Latin America.",
    },
    {
      q: "How do the free options compare?",
      a: `Zernio is free for up to 2 connected accounts, with no credit card. Reportei Connect is free for up to ${CONNECT.free} connections, with no time limit.`,
    },
  ],
  sources: [
    adRates,
    { label: "Zernio pricing", href: "https://zernio.com/pricing" },
    { label: "Zernio platforms", href: "https://docs.zernio.com/platforms" },
    { label: "Zernio MCP", href: "https://docs.zernio.com/mcp" },
    ...CONNECT_SOURCES,
  ],
  trademarks: "Zernio is a trademark of its owner.",
}
