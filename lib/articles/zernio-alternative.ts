// /en/zernio-alternative
// Zernio figures come from zernio.com/pricing and docs.zernio.com, read on the date in UPDATED. The price table and
// the break-even point are calculated from the two rulers, so they follow a price change on either side.

import { breakEven, monthlyPrice, usd } from "@/lib/pricing"
import { CONNECT, CONNECT_SOURCES, UPDATED } from "@/lib/articles/connect-facts"
import { zernioPrice } from "@/lib/articles/unified-marketing-apis"
import type { Article } from "@/lib/articles/types"

const z = (accounts: number) => `$${new Intl.NumberFormat("en-US").format(zernioPrice(accounts))}`
const connect = (accounts: number) => monthlyPrice("USD", accounts)
const percentLower = (low: number, high: number) => `${Math.round((1 - low / high) * 100)}% lower`

// Where the Connect starts to cost less (Zernio's free tier wins below it) and where Zernio's $1 tier catches up.
export const CHEAPER_FROM = (() => {
  for (let accounts = 1; accounts < 500; accounts++) if (connect(accounts) < zernioPrice(accounts)) return accounts
  return 0
})()
export const BREAK_EVEN = breakEven(zernioPrice, 100) ?? 0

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

const range = `${percentLower(connect(100), zernioPrice(100)).replace(" lower", "")} to ${percentLower(connect(10), zernioPrice(10))}`

export const ZERNIO_ALTERNATIVE: Article = {
  path: "/en/zernio-alternative",
  partial: "zernioAlternative",
  title: "Compare Zernio and Reportei Connect on 9 Criteria (2026)",
  description:
    "Compare Zernio and Reportei Connect on pricing from 10 to 500 accounts, marketing metrics, publishing, inbox, MCP, and LatAm integrations before you build.",
  eyebrow: "Reportei Connect or Zernio",
  h1: "Compare Zernio and Reportei Connect on 9 Criteria",
  updated: UPDATED.iso,
  updatedLabel: UPDATED.label,
  breadcrumb: [
    { name: "Reportei Connect", path: "/en" },
    { name: "Zernio alternative", path: "/en/zernio-alternative" },
  ],
  lead: [
    `**Zernio** (formerly Late) is a developer API and hosted MCP built around social publishing on 12 networks, a unified inbox, messaging through WhatsApp, SMS, and voice, and ads management. **Reportei Connect** is a marketing API built around **normalized metrics from ${CONNECT.native} marketing, CRM, and e-commerce platforms**, plus **${CONNECT.toolkits} action toolkits**, social publishing, and ad creation on Meta, Google, and TikTok Ads.`,
    "Choose Zernio when you need a unified inbox, SMS or voice, post scheduling, or hosted MCP today. Choose Reportei Connect when you need marketing, CRM, and e-commerce analytics across channels, Latin American platforms, or a lower price between 10 and 200 connected accounts.",
  ],
  sections: [
    {
      h2: "Side-by-side comparison: Zernio and Reportei Connect",
      blocks: [
        {
          table: [
            ["Criterion", "Reportei Connect", "Zernio"],
            ["**Primary focus**", `Normalized marketing, CRM, and e-commerce metrics, publishing, and ${CONNECT.toolkits} toolkits`, "Social publishing, unified inbox, messaging, blogs, and ads"],
            ["**Integrations**", `**${CONNECT.total} platforms**: ${CONNECT.native} native metrics integrations and ${CONNECT.toolkits} action toolkits`, "61 integrations listed in its docs, across social, messaging, blogs, ads, and CRM"],
            ["**Social publishing**", `${CONNECT.publishingCount} networks: ${CONNECT.publishing}`, "12 networks, adding TikTok, X, Bluesky, Google Business Profile, Reddit, and Snapchat (closed beta)"],
            ["**Scheduling and queues**", CONNECT.scheduling, "Yes, unlimited posts, queues, threads, first comments, and a calendar"],
            ["**Inbox, WhatsApp, SMS, and voice**", "Sends WhatsApp messages through the WhatsApp toolkit. No unified inbox, SMS or voice", "Yes: DMs, comments, reviews, email, WhatsApp, Telegram, SMS, RCS, and voice"],
            ["**CRM, e-commerce, and analytics metrics**", `Yes, ${CONNECT.native} native integrations, including HubSpot, Pipedrive, Kommo, Shopify, WooCommerce, GA4, Search Console, RD Station, Kiwify, and Hotmart`, "Social and ads analytics. Lists CRM integrations (HubSpot, Salesforce, HighLevel) and blog publishing (WordPress, Shopify, Wix, Webflow)"],
            ["**Hosted MCP server**", CONNECT.mcp, "Yes, at mcp.zernio.com"],
            ["**LatAm and Brazil platforms**", `Metrics from ${CONNECT.latamNative}. Toolkits for ${CONNECT.latamToolkits}`, "RD Station, Hotmart, Kiwify, and Kommo are not in its platform list"],
            ["**Price from 10 to 100 accounts**", `**${usd(10)} to ${usd(100)} a month** (${CONNECT.extra} per connection above 10)`, `**${z(10)} to ${z(100)} a month** (2 free, $6 from 3 to 10, $3 from 11 to 100, $1 above)`],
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
            "**Ads management on more networks:** Zernio lists Meta, Google, TikTok, LinkedIn, X, Pinterest, Reddit, Microsoft, and Amazon Ads, among others. Reportei Connect creates ads on Meta Ads, Google Ads, and TikTok Ads.",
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
            `**A base price ${range} between 10 and 100 accounts:** Zernio charges $6 per account from 3 to 10 and $3 from 11 to 100. Reportei Connect costs less from **${CHEAPER_FROM} to ${BREAK_EVEN - 1} connected accounts**.`,
            `**Brazilian and Latin American platforms, with billing in reais:** metrics from ${CONNECT.latamNative}, toolkits for ${CONNECT.latamToolkits}, billing in BRL for accounts in Brazil (${CONNECT.brl}), and support in Portuguese.`,
          ],
        },
      ],
    },
    {
      h2: "Cost from 2 to 500 connected accounts",
      blocks: [
        `The monthly base cost on both public pricing pages, read on ${UPDATED.label}. Zernio's metered add-ons are left out: sent messages above 10,000 a month, managed ads above 500, and telecom usage.`,
        {
          numeric: true,
          table: [
            ["Connected accounts", "Reportei Connect", "Zernio, account fees", "Lower cost"],
            ...[2, 10, 50, 100, 200, BREAK_EVEN, 500].map(row),
          ],
        },
        { note: "Reportei Connect prices apply after the 15-day trial. Zernio's ruler is graduated: each price applies only to the accounts inside its band." },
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
            `You are prototyping with 1 or 2 accounts on the free tier, or you run **more than ${BREAK_EVEN} social accounts**, where the $1 tier costs less than ${CONNECT.extra} per connection.`,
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
            "You are growing between **10 and 200 connected accounts** and want a lower monthly cost with no metering per message or per active ad.",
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
      a: `For most early and mid-stage products, yes. Between ${CHEAPER_FROM} and ${BREAK_EVEN - 1} connected accounts, Reportei Connect (${CONNECT.price}) costs less than Zernio's account fees (${z(10)} at 10 accounts, ${z(50)} at 50, ${z(100)} at 100). Zernio costs less for 1 or 2 accounts, which are free, and above ${BREAK_EVEN} accounts, where its $1 tier catches up.`,
    },
    {
      q: "Does Reportei Connect support WhatsApp, SMS, or a unified DM inbox like Zernio?",
      a: `It has no inbox, SMS, or phone numbers. Reportei Connect focuses on marketing, CRM, and e-commerce metrics from ${CONNECT.native} platforms, publishing to ${CONNECT.publishingCount} networks, ad creation on Meta, Google, and TikTok Ads, and ${CONNECT.toolkits} action toolkits, one of which sends WhatsApp messages. For unified inboxes, DMs, SMS, or voice, Zernio is built for that.`,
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
      a: `Zernio is free for up to 2 connected accounts, with no credit card. Reportei Connect has a 15-day free trial with all ${CONNECT.total} platforms and no credit card.`,
    },
  ],
  sources: [
    { label: "Zernio pricing", href: "https://zernio.com/pricing" },
    { label: "Zernio platforms", href: "https://docs.zernio.com/platforms" },
    { label: "Zernio MCP", href: "https://docs.zernio.com/mcp" },
    ...CONNECT_SOURCES,
  ],
  trademarks: "Zernio is a trademark of its owner.",
}
