import type { Messages, Rich } from "@/lib/messages/pt"
import { PRICING, money } from "@/lib/pricing"

const num = (value: number) => value.toLocaleString("en-US")

// The plan's price in this language's currency, from the single source in lib/pricing.ts.
const price = {
  base: money("USD", PRICING.USD.base),
  extra: money("USD", PRICING.USD.extra),
  included: PRICING.USD.included,
}

export const en: Messages = {
  meta: {
    homeTitle: (total: number) => `Marketing data API: integrate ${num(total)} platforms | Reportei Connect`,
    homeDescription: (n, toolkits) =>
      `Integrate ${num(n + toolkits)} platforms into your software with a single API: metrics from ${n} marketing, CRM and e-commerce platforms and actions in ${num(toolkits)} more of your customers' apps.`,
    softwareDescription: (n) =>
      `An API that brings your customers' metrics from ${n} marketing, CRM and e-commerce platforms into your product.`,
    integrationsTitle: (n) => `Reportei Connect integrations: ${num(n)} platforms in one API`,
    integrationsDescription: (n) =>
      `Meta Ads, Google Ads, Instagram, HubSpot, Shopify, WhatsApp, Slack and more: the ${num(n)} platforms your product reaches through a single API.`,
    ogImageAlt: (n) => `Reportei Connect: ${num(n)} integrations in one API`,
  },
  language: {
    label: "Language",
  },
  header: {
    nav: {
      practice: "In practice",
      integrations: "Integrations",
      clients: "Customers",
      ai: "With AI",
      pricing: "Pricing",
      docs: "Docs",
    },
    login: "Log in",
    signup: "Start free trial",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  footer: {
    tagline: (n, toolkits) =>
      `Metrics from ${n} marketing, CRM and e-commerce platforms and actions in ${num(toolkits)} more apps, in one API for your system.`,
    product: "Product",
    company: "Company",
    apis: "APIs",
    developers: "Developers",
    whatIs: "What it is",
    practice: "In practice",
    integrations: "Integrations",
    pricing: "Plans and pricing",
    faq: "FAQ",
    about: "About Reportei",
    stories: "Customer stories",
    comparisons: "Comparisons",
    contact: "Contact",
    allIntegrations: "All integrations",
    toolkits: "Toolkits",
    guides: "API guides",
    docs: "Documentation",
    ai: "Build it with AI",
    signup: "Start free trial",
    copyright: (year) => `© ${year} Reportei Connect. A Reportei product.`,
    terms: "Terms of service",
  },
  hero: {
    title: (total) => `Connect your SaaS or AI agent to ${num(total)} platforms with 1 API.`,
    copy: (n, toolkits, tools) =>
      `Normalized metrics from ${n} marketing platforms and ${num(tools)} actions across ${num(toolkits)} of your customers' apps, with no Meta or Google app review to wait for.`,
    signup: "Start free trial",
    demo: "Book a demo",
    trial: "15-day free trial. No credit card, and no limit on customers or connections.",
    buildWith: "Build it with",
    seePrompt: "See the prompt",
  },
  productShots: {
    heading: "Inside Connect",
    tabsLabel: "Connect screens",
    enlarge: "Open the {label} screenshot in a new tab",
    metrics: {
      label: "Metrics",
      alt: "The Explorer interface: Meta Ads reach metric selected, with the payload sent and the API response.",
      caption: "Pick the metrics, see the real API response and copy the code in cURL, Node.js, Python or PHP.",
    },
    posts: {
      label: "Posts",
      alt: "Connect's posts panel: a customer's Instagram posts with type, status and publishing date.",
      caption: "Follow every post published to your customers' accounts through the API, with type, status and publishing time.",
    },
    ads: {
      label: "Ads",
      alt: "Connect's ads panel: a customer's Meta Ads campaigns and ad sets with objective, status and budget.",
      caption: "See the campaigns, ad sets and ads created through the API, with the status and budget of each.",
    },
  },
  clients: {
    heading: "Companies already using Reportei Connect",
    newTab: (name) => `${name} (opens in a new tab)`,
    caseLabel: (name) => `${name} case study`,
  },
  whatIs: {
    title: "What is Reportei Connect?",
    copy: (n, toolkits, tools) =>
      `A single API for your SaaS or AI agent to read metrics from ${n} marketing platforms, publish content, manage ads and execute ${num(tools)} actions across ${num(toolkits)} more of your customers' apps.`,
    about:
      "Built by Reportei, with more than 10 years of experience in marketing reports and over 10,000 active customers.",
  },
  apiDemo: {
    eyebrow: "In practice",
    title: "One API call, the result in your customer's account.",
    copy: "See what you send to Connect and what happens on the other side, for each part of the API.",
    tabsLabel: "Parts of the API",
    footnote: "Illustrative values. The full contract of each endpoint is in the",
    footnoteLink: "API documentation",
    placeholders: {
      accountKey: "<your account key>",
      customerToken: "<customer token>",
      metaConnection: "<Meta Ads connection>",
    },
    metrics: {
      label: "Metrics",
      step: "Query",
      title: "Fetch metrics from any connected account",
      body: "Choose the connection, the period and the metrics. The response comes in the same format for every integration.",
      inProduct: "In your product",
      account: "Your customer's Meta Ads · September",
      reach: "Total reach",
      reachHint: "people saw the ads at least once",
    },
    ads: {
      label: "Ads",
      panel: "In your customer's ad account",
      campaign: "Campaign",
      adset: "Ad set",
      ad: "Ad",
      traffic: "Traffic",
      placements: "Facebook and Instagram",
      offer: "Up to 50% off",
      shopNow: "Shop now",
      adName: "Black Friday, image",
      budget: "R${amount}/day",
      was: "R${amount}",
      inReview: "In review",
      active: "Active",
      running: "Running",
      create: {
        step: "Create",
        title: "Create the campaign, the ad set and the ad in one call",
        body: "Everything starts paused and is only activated at the last step.",
      },
      adjust: {
        step: "Adjust",
        title: "Change budget and status without opening the ads manager",
        body: "Retry the call with the same Idempotency-Key without duplicating anything.",
      },
      track: {
        step: "Track",
        title: "Know when the platform approved it",
        body: "Your product shows whether the ad is in review, running or rejected.",
      },
    },
    posts: {
      label: "Posts",
      instagramPanel: "On your customer's Instagram",
      facebookPanel: "On your customer's Page",
      brand: "My Brand",
      handle: "my_brand",
      caption: "Summer collection #summer",
      facebookCaption: "Summer collection coming to stores",
      firstComment: "Link in bio!",
      now: "Just now",
      nowPublic: "Just now · Public",
      publishing: "Publishing…",
      like: "Like",
      comment: "Comment",
      share: "Share",
      statusPublishing: "Publishing",
      statusPublished: "Published",
      publish: {
        step: "Publish",
        title: "Publish to your customer's Instagram",
        body: "Send the caption and the media. Connect publishes through the account your customer connected.",
      },
      track: {
        step: "Track",
        title: "Know when the post went live",
        body: "The response brings the status of each media item and the link to the published post.",
      },
      facebook: {
        step: "Facebook",
        title: "The same call for a Facebook Page",
        body: "Switch the integration and the same format publishes to your customer's Page.",
      },
    },
  },
  howItWorks: {
    title: "How it works in practice",
    copy: "From your customers' accounts to your system's features.",
    steps: [
      {
        title: "Connect the accounts",
        body: (n) => `Choose from ${num(n)} integrations and send a link for your customer to authorize their accounts in seconds.`,
      },
      {
        title: "Call the API (or let your agent call it)",
        body: () => "Read normalized metrics, publish posts, manage ads or trigger actions on connected accounts.",
      },
      {
        title: "Ship in days",
        body: () => "Launch dashboards, automations or AI agents inside your product without spending months maintaining integrations.",
      },
    ],
  },
  problems: {
    eyebrow: "What we take care of",
    title: "The work you don't have to do.",
    copy: "Keeping integrations working for hundreds of accounts is what eats up the team.",
    items: [
      { problem: "App review on every platform", solution: "Native integrations use Connect's apps, already approved by the platforms." },
      { problem: "One OAuth flow per network", solution: "You generate a link and your customer authorizes the accounts on a Connect screen." },
      { problem: "Tokens that expire", solution: "Connect renews tokens on the integrations that support renewal." },
      { problem: "Connections that drop without warning", solution: "Your system receives a webhook when a connection changes status." },
      { problem: "Every API returns a different format", solution: "Metrics from every platform arrive in the same format." },
      { problem: "APIs that change all the time", solution: "New versions and deprecated fields are handled by the Reportei team." },
    ],
  },
  caseStudy: {
    badge: "Customer story",
    title: "Leadster now shows its customers what each lead costs on every channel.",
    body: "With Reportei Connect, its Super Dashboard crosses chatbot leads with Google Ads, Meta Ads and LinkedIn Ads.",
    readCase: "Read the full case study (Portuguese)",
    watch: "Watch the presentation",
  },
  carousel: {
    roledescription: "carousel",
    label: "Leadster Super Dashboard screens",
    previous: "Previous slide",
    next: "Next slide",
    slides: [
      "Leadster Super Dashboard - custom events and spend per conversion",
      "Google Ads campaigns with detailed spend and conversion metrics",
      "Consolidated view by channel - Google Ads, LinkedIn Ads and Meta Ads",
      "Spend per conversion with cost per lead and conversion rate",
      "Full campaign analysis with metrics from every channel",
    ],
  },
  networks: {
    title: "{n} integrations for your product",
    copy: "Metrics from paid media, social networks, CRM and e-commerce, and actions in apps such as WhatsApp, Slack and ClickUp.",
    searchLabel: "Search integrations",
    searchPlaceholder: "E.g. Google Ads, HubSpot or Shopify",
    filterLabel: "Filter integrations by category",
    all: "All ({n})",
    found: { one: "1 integration found", other: "{n} integrations found" },
    seeAll: "See all {n} integrations",
    showAll: "Show all {n} found",
    toolkitBadge: "Toolkit",
    toolkitHint: "Runs actions, no metrics",
  },
  categories: {
    "Mídia paga": "Paid media",
    "Redes sociais": "Social networks",
    "Analytics e SEO": "Analytics and SEO",
    "Marketing e CRM": "Marketing and CRM",
    Atendimento: "Support and communication",
    "E-commerce e vendas": "E-commerce and sales",
    Financeiro: "Finance",
    Produtividade: "Productivity",
    "Ferramentas de dev": "Developer tools",
  },
  integrationNames: {
    "Perfil da Empresa no Google": "Google Business Profile",
    "LinkedIn (páginas)": "LinkedIn (pages)",
    "LinkedIn (perfis pessoais)": "LinkedIn (personal profiles)",
  },
  ai: {
    eyebrow: "Build it with AI",
    title: "Your coding agent does the integration.",
    copy: "Copy the prompt and paste it into Claude Code, Cursor or Codex. The agent opens your sign-up, reads the API specification and implements the integration.",
    windowTitle: "your-project · coding agent",
    promptEcho: "> I need to integrate Reportei Connect into this project…",
    transcript: [
      "Reading app.connect.reportei.com/provision-trial.md",
      "Sign-up link sent. Waiting for you to create the account",
      "Account created. Key saved as CONNECT_API_KEY in .env",
      "Reading the specification at /openapi.json",
      "Creating customers and the connection link in the backend",
      "Smoke test: metrics from a connected account",
    ],
    transcriptCaption:
      "Example of what the agent does when following the prompt: reads the instructions, waits for the sign-up, stores the key in .env, reads the specification and implements the integration.",
    resources: {
      docs: {
        title: "API documentation",
        cta: "Read the docs",
      },
      openapi: {
        title: "OpenAPI specification",
        cta: "Open openapi.json",
      },
      explorer: {
        title: "Connect Explorer",
        cta: "Try it in the Explorer",
      },
    },
  },
  delegate: {
    sentence:
      "I need to integrate Reportei Connect into this project. Read the instructions at https://app.connect.reportei.com/provision-trial.md and follow the steps described there.",
    copy: "Copy prompt",
    copied: "Copied!",
    copiedStatus: "Prompt copied",
  },
  pricing: {
    eyebrow: "Plans and pricing",
    title: "Grow with your customers. Connect keeps up.",
    copy: `Starting at ${price.base}/month with ${price.included} connections included and ${price.extra}/month per additional connection. No charge per API call and no setup fee.`,
    fullTable: "See full pricing breakdown",
    connectionLine: "1 connection = 1 connected account (e.g. an Instagram profile).",
    howWeBill: "How we bill",
    embedTitle: "Reportei Connect plans and pricing",
    fallbackTitle: "Connect plan",
    fallbackBody: "See the prices and estimate what you would pay.",
    fallbackCta: "See plans and pricing",
  },
  faq: {
    title: "Frequently asked questions",
    productGroup: "About Connect",
    pricingGroup: "Pricing and connections",
    termsBefore: "See the full conditions in the",
    termsLink: "Reportei Connect terms of service",
    product: [
      {
        q: () => "What can I do with Reportei Connect?",
        a: (n, toolkits) => [
          [`Query metrics from ${n} marketing, CRM and e-commerce platforms, publish posts, manage ads and run actions in ${num(toolkits)} more of your customers' apps, all through one API.`],
        ],
      },
      {
        q: () => "Do I need to create and get an app approved on each platform?",
        a: (n) => [
          [
            `Not for the ${n} native integrations (Meta, Google, Instagram, HubSpot and others), where you use Connect's approved apps. For OAuth toolkits, you register your app's credentials once and Connect runs the authorization flow, stores the tokens encrypted and renews them when the provider allows it.`,
          ],
        ],
      },
      {
        q: () => "Do my customers need a Reportei account?",
        a: () => [
          ["No. Your customer authorizes the accounts on a Connect screen and keeps using only your product."],
        ],
      },
      {
        q: () => "How are my customers' tokens stored?",
        a: () => [
          ["Connect stores the credentials encrypted and uses them only for authorized queries and actions."],
        ],
      },
      {
        q: () => "Can I implement it with an AI agent?",
        a: () => [
          [
            "Yes. The prompt in the ",
            { link: "ia", text: "Build it with AI" },
            " section guides Claude Code, Cursor or Codex to implement the integration in your project.",
          ],
        ],
      },
    ],
    pricing: [
      {
        q: () => "Is every integration included in the plan?",
        a: () => [
          ["Yes. They are all on the same plan, at the same price per connection."],
        ],
      },
      {
        q: () => "How is the bill calculated?",
        a: () => [
          [
            `The plan costs ${price.base}/month with ${price.included} active connections included and ${price.extra}/month per additional connection, with no charge per API call. Full details are in `,
            { link: "billing", text: "How we bill" },
            ".",
          ],
        ],
      },
      {
        q: () => "Can I try it without a credit card?",
        a: () => [
          ["Yes. The trial lasts 15 days, with no credit card."],
        ],
      },
      {
        q: () => "Can I cancel at any time?",
        a: () => [
          ["Yes. The cancellation takes effect at the end of the current billing cycle."],
        ],
      },
    ],
  },
  cta: {
    title: "See Connect applied to your product.",
    copy: "Try it for 15 days with no card, or walk our team through your use case.",
    signup: "Start free trial",
    demo: "Book a demo",
  },
  integrationsPage: {
    eyebrow: "Integrations",
    title: (n) => `${num(n)} platforms in one API for your product`,
    copy: (n, toolkits) =>
      `Metrics from ${n} paid media, social, CRM and e-commerce platforms in the same format, and actions in ${num(toolkits)} more apps with toolkits.`,
    popular: "Most requested APIs",
    apiOf: (platform) => `${platform} API`,
    catalog: "Full catalog",
    comparisons: "Comparisons",
    versus: (competitor) => `Connect or ${competitor}`,
  },
  toolkits: {
    breadcrumb: "Toolkits",
    breadcrumbLabel: "Breadcrumb",
    home: {
      eyebrow: "Toolkits",
      title: (n) => `Beyond data: ${num(n)} apps your product operates`,
      copy: (tools) =>
        `${tools} tools your product and your AI agents run on your customer's account, through the same API.`,
      flows: [
        "A marketing agent reads Meta Ads ROAS and sends an alert to Slack or WhatsApp.",
        "A sales SaaS updates opportunities in Capsule and opens follow-up tasks in Jira or Asana.",
        "An e-commerce agent pairs Mercado Livre orders and Shopify sales with ad campaign spend.",
      ],
      cta: (n) => `See all ${num(n)} toolkits`,
    },
    hub: {
      metaTitle: (n, tools) => `Reportei Connect toolkits: ${n} apps and ${tools} tools in one API`,
      metaDescription: (n, tools) =>
        `WhatsApp, Notion, Jira, Stripe and ${n - 4} more apps: ${tools} tools your product and your AI agents run on your customers' accounts.`,
      eyebrow: "Toolkits",
      h1: (n) => `${n} apps your product and your AI agents operate through one API`,
      copy: "Your customer connects the app account once. Your system sends messages, creates tasks, reads contacts and books meetings by calling the tools through the same endpoint, without building each app's API.",
      toolCount: (n) => (n === 1 ? "1 tool" : `${n} tools`),
      stats: (n, tools) => `${n} toolkits · ${tools} tools`,
    },
    categories: {
      communication: "Communication",
      crm: "CRM and sales",
      marketing: "Marketing",
      email_marketing: "Email marketing",
      ecommerce: "E-commerce",
      finance: "Finance and payments",
      support: "Customer support",
      project_management: "Project management",
      productivity: "Productivity",
      scheduling: "Scheduling",
      analytics: "Analytics",
      file_storage: "File storage",
      developer_tools: "Developer tools",
    },
    auth: {
      api_key: {
        label: "API key",
        body: "Your customer pastes the app's key on a Connect screen, or your system sends the key with POST /api/customer-toolkits, with no screen.",
      },
      basic: {
        label: "Username and password",
        body: "Your customer enters the app credentials on a Connect screen, or your system sends them with POST /api/customer-toolkits, with no screen.",
      },
      oauth2: {
        label: "OAuth with your product's app",
        body: (slug) =>
          `You register your product's OAuth app once, with POST /api/merchants/credentials/${slug}, and your customer authorizes the account on a consent screen. Connect renews the token when it is about to expire.`,
      },
    },
    hostParams: (params) => `When connecting, your customer also enters ${params}: the address of their account on the app's API.`,
    toolkit: {
      metaTitle: (name) => `${name} API for SaaS and AI agents`,
      h1: (name) => `${name} in your product and your AI agents, through one API`,
      signup: "Start free trial",
      docs: "Read the docs",
      trial: "15 days to try it. No credit card.",
      sampleCaption: (tool) => `Example: the "${tool}" tool on an account your customer connected.`,
      howEyebrow: "How it works",
      howTitle: (name) => `From a connected customer to the first ${name} call.`,
      steps: (name) => [
        {
          title: "Your customer connects the account",
          body: `Your system opens a Connect session for the toolkit and your customer connects their ${name} account. You get the connection id.`,
        },
        {
          title: "Your product calls the tool",
          body: "A POST to /api/tools/{tool}/execute with the connection id and arguments. On success, Connect preserves the app's response status and body.",
        },
        {
          title: "Connect handles the rest",
          body: "It stores the credential encrypted, renews tokens for OAuth connections that support renewal and records executions in an audit trail available through the API.",
        },
      ],
      useCasesEyebrow: "Use cases",
      useCasesTitle: (name) => `What your product does with ${name}.`,
      connectEyebrow: "Connection",
      connectTitle: "How your customer connects the account",
      toolsEyebrow: "Tools",
      toolsTitle: (name, n) => `${n} ${name} tools`,
      seeAllTools: (n) => `See all ${n} tools`,
      faqTitle: (name) => `Questions about the ${name} toolkit`,
      faq: (name, tools, modes) => [
        {
          q: `Do I need to build against the ${name} API?`,
          a: `No. Connect ships ${tools} ${name} tools, described and ready. Your customer connects the account and your system calls every tool through the same endpoint, with the same request format.`,
        },
        {
          q: `How does my customer connect their ${name} account?`,
          a: `With the mode the toolkit accepts: ${modes}. Connect stores the credential encrypted and never returns it to your system.`,
        },
        {
          q: "Does it work with AI agents?",
          a: "Yes. Each tool's input is described in JSON Schema, which your agent uses directly as a tool definition. The agent picks the tool and the arguments, and your system makes the call to Connect.",
        },
        {
          q: "Does my customer need a Reportei account?",
          a: "No. Your customer connects the account on a Connect screen, or your system sends the credential through the API, and they keep using only your product.",
        },
      ],
      relatedTitle: "Toolkits in the same category",
      allToolkits: (n) => `See all ${n} toolkits`,
      officialDocs: (name) => `Official ${name} documentation`,
    },
    toolsPage: {
      metaTitle: (name, n) => `${name}: all ${n} API tools`,
      metaDescription: (name, n, examples) =>
        `The ${n} tools of the ${name} toolkit on Reportei Connect: ${examples} and more. Each one with its parameters and a sample call.`,
      h1: (name) => `${name} tools`,
      copy: (name, n) =>
        `The ${n} ${name} operations your product runs on your customer's account through Connect. All of them use the same endpoint, POST /api/tools/{tool}/execute.`,
    },
    tool: {
      metaTitle: (tool, name) => `${name} API: ${tool}`,
      metaSuffix: (name) => `Run it on your customer's ${name} account through Reportei Connect.`,
      h1: (tool, name) => `${tool} with the ${name} API`,
      requestTitle: "The request",
      requestCopy:
        "Your system sends your customer's connection id and the tool arguments. The headers are the same as the rest of the Connect API: your product's token and your customer's token.",
      responseTitle: "The response",
      responseCopy:
        "On success, Connect preserves the app's response status and body. HTTP errors returned by the app use the {error, api_error} envelope; authentication or validation can fail before execution. The X-Toolkit-Execution-Id header identifies the recorded execution, available at GET /api/tools/executions/{uuid}.",
      paramsTitle: "Parameters",
      paramsNote: "",
      columns: { name: "Parameter", type: "Type", required: "Required", description: "Description" },
      yes: "Yes",
      no: "No",
      values: "Values:",
      noParams: "This tool takes no arguments.",
      connectionsTitle: "Supported connections",
      connectionsCopy: (name) =>
        `Your customer connects their ${name} account once, with one of the modes below. The same connection serves every tool of the toolkit.`,
      aiTitle: "Ready for AI agents",
      aiCopy: (slug) =>
        `This tool's input is a JSON Schema, available at GET /api/tools/${slug}. It becomes your agent's tool definition with no conversion.`,
      identifier: "Identifier",
      otherTools: (name) => `Other ${name} tools`,
    },
  },
  features: {
    home: {
      eyebrow: "Features",
      title: "Read data, publish, manage ads and run actions through one API",
      copy: (tools) =>
        `Normalized metrics, social publishing, ads management and ${tools} ready-to-run actions across your customers' connected accounts.`,
      cards: {
        posts: "Publish to Instagram, Facebook, Threads, LinkedIn, Pinterest and YouTube Shorts.",
        ads: "Create campaigns and ads in your customers' Meta Ads, Google Ads and TikTok Ads. On Meta Ads, also boost posts and manage what is live.",
        metrics: (n) => `Numbers, charts and tables from ${n} platforms in the same format.`,
        toolkits: (tools, toolkits) =>
          `Run ${num(tools)} actions in ${num(toolkits)} apps such as WhatsApp, Slack, Notion, Jira and Mercado Livre through the same API.`,
      },
      seeAll: (area) => `Explore ${area} API`,
      toolkitsCta: (n) => `Explore ${num(n)} Toolkits`,
    },
    nav: "Features",
    breadcrumbLabel: "Breadcrumb",
    areas: {
      posts: {
        name: "Posts",
        metaTitle: "Social media publishing API for SaaS",
        metaDescription: "Publish carousels, reels, stories, pins and Shorts to your customers' Instagram, Facebook, Threads, LinkedIn, Pinterest and YouTube accounts through one API.",
        h1: "Publish to your customers' social accounts through one API",
        intro: "Your customer connects the accounts once. Your product publishes to Instagram, Facebook, Threads, LinkedIn, Pinterest and YouTube Shorts through the same endpoint, and follows each post to the end.",
      },
      ads: {
        name: "Ads",
        metaTitle: "Meta Ads, Google Ads and TikTok Ads API to create and manage ads",
        metaDescription: "Create campaigns, ad sets and ads in your customers' Meta Ads, Google Ads and TikTok Ads accounts, boost posts, target audiences and edit budgets through one API.",
        h1: "Create and manage ads in your customers' Meta Ads, Google Ads and TikTok Ads through one API",
        intro: "Everything is created paused, every write is idempotent and a failure midway undoes what was already created. Your product runs your customer's ad account without going through Meta's app review.",
      },
      metrics: {
        name: "Metrics",
        metaTitle: "Marketing metrics API for SaaS",
        metaDescription: (n) => `Metrics from ${n} marketing, CRM and e-commerce platforms of your customers through one API: numbers, charts, tables and period comparison.`,
        h1: "Your customers' marketing metrics through one API",
        intro: "Your customer connects the accounts and your product queries numbers, charts and tables in the same format, from any platform in the catalog, right away or by webhook.",
      },
      llm: {
        name: "LLM",
        metaTitle: "OpenAI-compatible LLM API with your own keys",
        metaDescription: "Call OpenAI, Anthropic and Meta models in the OpenAI API format, with your own key for each provider, streaming, fallback and tools.",
        h1: "OpenAI, Anthropic and Meta in one API, with your own keys",
        intro: "One endpoint in the OpenAI chat completions format for the models of all three providers. Each call uses the key you registered for that provider, and switching models is changing a string.",
      },
    },
    hub: {
      capabilities: "What you can do",
      integrations: "Metrics by platform",
      integrationsCopy: "The catalog of each platform, with what you can query and the id of each metric.",
      models: "Available models",
      otherAreas: "Other features",
      sampleCaption: (title) => `Example: ${title}.`,
      sampleLink: "See the page",
    },
    capability: {
      h1: (title) => `${title} via API`,
      metaTitle: (title) => `${title} via API`,
      can: "What you can do",
      rules: "Rules and limits",
      request: "The request",
      fields: "Main fields",
      columns: { name: "Field", type: "Type", required: "Required", description: "Description" },
      yes: "Yes",
      no: "No",
      worksWith: "Works with",
      useCases: "Who it is for",
      faq: "Frequently asked questions",
      related: "Related",
      seeAll: (area) => `See everything you can do with ${area}`,
      signup: "Start free trial",
      docs: "Read the docs",
    },
    metricsIntegration: {
      metaTitle: (name) => `${name} metrics API`,
      metaDescription: (name, n, examples) => `${n} ${name} metrics of your customers through one API: ${examples} and more. Numbers, charts and tables in the same format.`,
      h1: (name) => `${name} metrics via API`,
      intro: (name, n) => `Your customer connects their ${name} account and your product queries ${n} metrics through the same endpoint as every other platform. Each metric has an id (reference_key) that goes in the request.`,
      groups: { number_v1: "Numbers", chart_v1: "Charts", datatable_v1: "Tables", datagrid_v1: "Tables" },
      count: (n) => (n === 1 ? "1 metric" : `${n} metrics`),
      sampleCaption: (title) => `Example: the "${title}" metric of a connected account.`,
      comparisonCaption: (title) => `Example: "${title}" in October, compared to September.`,
      examplesTitle: (name) => `More ${name} request examples`,
      examplesCopy: "The same endpoint for every kind of metric. The metrics and dimensions of each item come from the platform catalog (GET /api/metrics/{integration_slug}).",
      exampleKinds: { chart_v1: "Chart", datatable_v1: "Table", number_v1: "Number" },
      others: "Metrics from other platforms",
    },
    llmModel: {
      metaTitle: (name) => `${name} API with your own key`,
      metaDescription: (name, provider) => `Call ${name}, by ${provider}, in the OpenAI API format through Reportei Connect, with your own key, streaming and fallback to other models.`,
      h1: (name) => `${name} via API, with your own key`,
      intro: (name, provider) => `${name} is a ${provider} model. Through Connect you call it in the OpenAI chat completions format, with the key you registered at ${provider}, and switch to another model by changing only the model field.`,
      specs: { provider: "Provider", context: "Context window", output: "Max output", tools: "Tools (function calling)", vision: "Image input", tokens: (n) => `${n} tokens` },
      sampleCaption: "The request in the OpenAI format. The provider key is yours, registered once in Connect.",
      others: "Other models",
    },
  },
}
