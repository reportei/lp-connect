import type { Messages, Rich } from "@/lib/messages/pt"
import { PRICING, money } from "@/lib/pricing"

const num = (value: number) => value.toLocaleString("fr-FR")

// The plan's price in this language's currency, from the single source in lib/pricing.ts.
const price = {
  base: money("USD", PRICING.USD.base),
  extra: money("USD", PRICING.USD.extra),
  included: PRICING.USD.included,
}

export const fr: Messages = {
  meta: {
    homeTitle: (total: number) => `API de données marketing : intégrez ${num(total)} plateformes | Reportei Connect`,
    homeDescription: (n, toolkits) =>
      `Intégrez ${num(n + toolkits)} plateformes à votre logiciel avec une seule API : les métriques de ${n} plateformes marketing, CRM et e-commerce et des actions dans ${num(toolkits)} autres apps de vos clients.`,
    softwareDescription: (n) =>
      `Une API pour intégrer à votre produit les métriques de ${n} plateformes marketing, CRM et e-commerce de vos clients.`,
    integrationsTitle: (n) => `Intégrations Reportei Connect : ${num(n)} plateformes dans une API`,
    integrationsDescription: (n) =>
      `Meta Ads, Google Ads, Instagram, HubSpot, Shopify, WhatsApp, Slack et plus : les ${num(n)} plateformes auxquelles votre produit accède via une seule API.`,
    ogImageAlt: (n) => `Reportei Connect : ${num(n)} intégrations dans une API`,
  },
  language: {
    label: "Langue",
  },
  header: {
    nav: {
      practice: "En pratique",
      integrations: "Intégrations",
      clients: "Clients",
      ai: "Avec l'IA",
      pricing: "Tarifs",
      docs: "Documentation",
    },
    login: "Se connecter",
    signup: "Commencer l'essai gratuit",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
  },
  footer: {
    tagline: (n, toolkits) =>
      `Les métriques de ${n} plateformes marketing, CRM et e-commerce et des actions dans ${num(toolkits)} autres apps, dans une API pour votre système.`,
    product: "Produit",
    company: "Entreprise",
    apis: "API",
    developers: "Développeurs",
    whatIs: "Qu'est-ce que c'est",
    practice: "En pratique",
    integrations: "Intégrations",
    pricing: "Offres et tarifs",
    faq: "Questions fréquentes",
    about: "À propos de Reportei",
    stories: "Témoignages clients",
    comparisons: "Comparatifs",
    contact: "Contact",
    allIntegrations: "Toutes les intégrations",
    toolkits: "Toolkits",
    guides: "Guides des API",
    docs: "Documentation",
    ai: "Implémenter avec l'IA",
    signup: "Commencer l'essai gratuit",
    copyright: (year) => `© ${year} Reportei Connect. Un produit Reportei.`,
    terms: "Conditions d'utilisation",
  },
  hero: {
    title: (total) => `Connectez votre SaaS ou agent IA à ${num(total)} plateformes avec 1 API.`,
    copy: (n, toolkits, tools) =>
      `Des métriques normalisées de ${n} plateformes marketing et ${num(tools)} actions dans ${num(toolkits)} apps de vos clients, sans attendre des mois de validation chez Meta et Google.`,
    signup: "Commencer l'essai gratuit",
    demo: "Réserver une démo",
    trial: "15 jours gratuits, sans carte bancaire et sans limite de clients ni de connexions.",
    buildWith: "Implémentez avec",
    seePrompt: "Voir le prompt",
  },
  productShots: {
    heading: "Connect de l'intérieur",
    tabsLabel: "Écrans de Connect",
    enlarge: "Agrandir la capture {label} dans un nouvel onglet",
    metrics: {
      label: "Métriques",
      alt: "Interface réelle de l'Explorer : métrique de couverture Meta Ads sélectionnée, avec le payload envoyé et la réponse de l'API.",
      caption: "Choisissez les métriques, voyez la vraie réponse de l'API et copiez le code en cURL, Node.js, Python ou PHP.",
    },
    posts: {
      label: "Posts",
      alt: "Panneau des posts de Connect : publications Instagram d'un client avec type, statut et date de publication.",
      caption:
        "Suivez chaque post publié sur les comptes de vos clients via l'API, avec type, statut et heure de publication.",
    },
    ads: {
      label: "Ads",
      alt: "Panneau des annonces de Connect : campagnes et ensembles de publicités Meta Ads d'un client avec objectif, statut et budget.",
      caption: "Consultez les campagnes, ensembles de publicités et annonces créés via l'API, avec le statut et le budget de chacun.",
    },
  },
  clients: {
    heading: "Ils utilisent déjà Reportei Connect",
    newTab: (name) => `${name} (s'ouvre dans un nouvel onglet)`,
    caseLabel: (name) => `Étude de cas ${name}`,
  },
  whatIs: {
    title: "Qu'est-ce que Reportei Connect ?",
    copy: (n, toolkits, tools) =>
      `Une seule API pour que votre SaaS ou agent IA lise les métriques de ${n} plateformes marketing, publie, gère des annonces et exécute ${num(tools)} actions dans ${num(toolkits)} autres apps de vos clients.`,
    about:
      "Créé par Reportei, fort de plus de 10 ans d'expérience dans le reporting marketing et de plus de 10 000 clients actifs.",
  },
  apiDemo: {
    eyebrow: "En pratique",
    title: "Un appel à l'API, le résultat dans le compte de votre client.",
    copy: "Voyez ce que vous envoyez à Connect et ce qui se passe de l'autre côté, pour chaque partie de l'API.",
    tabsLabel: "Parties de l'API",
    footnote: "Valeurs fictives. Le contrat complet de chaque endpoint se trouve dans la",
    footnoteLink: "documentation de l'API",
    placeholders: {
      accountKey: "<clé de votre compte>",
      customerToken: "<token du client>",
      metaConnection: "<connexion Meta Ads>",
    },
    metrics: {
      label: "Métriques",
      step: "Interroger",
      title: "Demandez les métriques d'un compte connecté",
      body: "Choisissez la connexion, la période et les métriques. La réponse arrive dans le même format pour toutes les intégrations.",
      inProduct: "Dans votre produit",
      account: "Meta Ads de votre client · septembre",
      reach: "Couverture totale",
      reachHint: "personnes ont vu les annonces au moins une fois",
    },
    ads: {
      label: "Annonces",
      panel: "Dans le compte publicitaire de votre client",
      campaign: "Campagne",
      adset: "Ensemble de publicités",
      ad: "Annonce",
      traffic: "Trafic",
      placements: "Facebook et Instagram",
      offer: "Jusqu'à -50 %",
      shopNow: "Acheter",
      adName: "Black Friday, image",
      budget: "{amount} R$/jour",
      was: "{amount} R$",
      inReview: "En examen",
      active: "Active",
      running: "Diffusée",
      create: {
        step: "Créer",
        title: "Créez la campagne, l'ensemble de publicités et l'annonce en un seul appel",
        body: "Tout est créé en pause et n'est activé qu'à la dernière étape.",
      },
      adjust: {
        step: "Ajuster",
        title: "Modifiez le budget et le statut sans ouvrir le gestionnaire de publicités",
        body: "Rejouez l'appel avec la même Idempotency-Key sans rien dupliquer.",
      },
      track: {
        step: "Suivre",
        title: "Sachez quand la plateforme a approuvé l'annonce",
        body: "Votre produit indique si l'annonce est en examen, diffusée ou refusée.",
      },
    },
    posts: {
      label: "Publications",
      instagramPanel: "Sur l'Instagram de votre client",
      facebookPanel: "Sur la Page de votre client",
      brand: "Ma Marque",
      handle: "ma_marque",
      caption: "Collection d'été #ete",
      facebookCaption: "La collection d'été arrive en boutique",
      firstComment: "Lien dans la bio !",
      now: "À l'instant",
      nowPublic: "À l'instant · Public",
      publishing: "Publication…",
      like: "J'aime",
      comment: "Commenter",
      share: "Partager",
      statusPublishing: "Publication en cours",
      statusPublished: "Publié",
      publish: {
        step: "Publier",
        title: "Publiez sur l'Instagram de votre client",
        body: "Envoyez la légende et le média. Connect publie avec le compte que votre client a connecté.",
      },
      track: {
        step: "Suivre",
        title: "Sachez quand le post est en ligne",
        body: "La réponse indique le statut de chaque média et le lien du post publié.",
      },
      facebook: {
        step: "Facebook",
        title: "Le même appel pour une Page Facebook",
        body: "Changez d'intégration et le même format publie sur la Page de votre client.",
      },
    },
  },
  howItWorks: {
    title: "Comment ça marche en pratique",
    copy: "Des comptes de vos clients aux fonctionnalités de votre système.",
    steps: [
      {
        title: "Connectez les comptes",
        body: (n) => `Choisissez parmi ${num(n)} intégrations et générez un lien pour que votre client autorise ses comptes en quelques secondes.`,
      },
      {
        title: "Appelez l'API (ou laissez votre agent le faire)",
        body: () => "Lisez des métriques normalisées, publiez des posts, gérez des annonces ou exécutez des actions sur les comptes connectés.",
      },
      {
        title: "Mettez en ligne en quelques jours",
        body: () => "Livrez des tableaux de bord, des automatisations ou des agents IA dans votre produit sans passer des mois à maintenir des intégrations.",
      },
    ],
  },
  problems: {
    eyebrow: "Ce dont nous nous chargeons",
    title: "Le travail que vous n'avez pas à faire.",
    copy: "Maintenir les intégrations fonctionnelles pour des centaines de comptes, c'est ce qui occupe l'équipe.",
    items: [
      { problem: "Validation de l'app sur chaque plateforme", solution: "Les intégrations natives utilisent les apps de Connect, déjà validées par les plateformes." },
      { problem: "Un parcours OAuth par réseau", solution: "Vous générez un lien et votre client autorise les comptes sur un écran Connect." },
      { problem: "Des tokens qui expirent", solution: "Connect renouvelle les tokens pour les intégrations qui le permettent." },
      { problem: "Des connexions qui tombent sans prévenir", solution: "Votre système reçoit un webhook quand une connexion change de statut." },
      { problem: "Chaque API renvoie un format différent", solution: "Les métriques de toutes les plateformes arrivent dans le même format." },
      { problem: "Des API qui changent sans arrêt", solution: "Les nouvelles versions et les champs obsolètes sont gérés par l'équipe Reportei." },
    ],
  },
  caseStudy: {
    badge: "Étude de cas client",
    title: "Leadster montre désormais à ses clients ce que coûte chaque lead sur chaque canal.",
    body: "Avec Reportei Connect, son Super Dashboard croise les leads des chatbots avec Google Ads, Meta Ads et LinkedIn Ads.",
    readCase: "Lire l'étude de cas complète (en portugais)",
    watch: "Voir la présentation",
  },
  carousel: {
    roledescription: "carrousel",
    label: "Écrans du Super Dashboard de Leadster",
    previous: "Diapositive précédente",
    next: "Diapositive suivante",
    slides: [
      "Super Dashboard de Leadster - personnalisation des événements et investissement par conversion",
      "Campagnes Google Ads avec métriques détaillées d'investissement et de conversion",
      "Vue consolidée par canal - Google Ads, LinkedIn Ads et Meta Ads",
      "Investissement par conversion avec coût par lead et taux de conversion",
      "Analyse complète des campagnes avec les métriques de tous les canaux",
    ],
  },
  networks: {
    title: "{n} intégrations pour votre produit",
    copy: "Les métriques des médias payants, réseaux sociaux, CRM et e-commerce, et des actions dans des apps comme WhatsApp, Slack et ClickUp.",
    searchLabel: "Rechercher une intégration",
    searchPlaceholder: "Ex. : Google Ads, HubSpot ou Shopify",
    filterLabel: "Filtrer les intégrations par catégorie",
    all: "Toutes ({n})",
    found: { one: "1 intégration trouvée", other: "{n} intégrations trouvées" },
    seeAll: "Voir les {n} intégrations",
    showAll: "Afficher les {n} trouvées",
    toolkitBadge: "Toolkit",
    toolkitHint: "Exécute des actions, sans métriques",
  },
  categories: {
    "Mídia paga": "Médias payants",
    "Redes sociais": "Réseaux sociaux",
    "Analytics e SEO": "Analytics et SEO",
    "Marketing e CRM": "Marketing et CRM",
    Atendimento: "Support et communication",
    "E-commerce e vendas": "E-commerce et ventes",
    Financeiro: "Finance",
    Produtividade: "Productivité",
    "Ferramentas de dev": "Outils pour développeurs",
  },
  integrationNames: {
    "Perfil da Empresa no Google": "Fiche d'établissement Google",
    "LinkedIn (páginas)": "LinkedIn (pages)",
    "LinkedIn (perfis pessoais)": "LinkedIn (profils personnels)",
  },
  ai: {
    eyebrow: "Implémentez avec l'IA",
    title: "Votre agent de code fait l'intégration.",
    copy: "Copiez le prompt et collez-le dans Claude Code, Cursor ou Codex. L'agent ouvre votre inscription, lit la spécification de l'API et implémente l'intégration.",
    windowTitle: "votre-projet · agent de code",
    promptEcho: "> Je dois intégrer Reportei Connect à ce projet…",
    transcript: [
      "Lecture de app.connect.reportei.com/provision-trial.md",
      "Lien d'inscription envoyé. En attente de la création du compte",
      "Compte créé. Clé enregistrée dans CONNECT_API_KEY du .env",
      "Lecture de la spécification sur /openapi.json",
      "Création des customers et du lien de connexion dans le backend",
      "Test rapide : métriques d'un compte connecté",
    ],
    transcriptCaption:
      "Exemple de ce que fait l'agent en suivant le prompt : il lit les instructions, attend l'inscription, enregistre la clé dans le .env, lit la spécification et implémente l'intégration.",
    resources: {
      docs: {
        title: "Documentation de l'API",
        cta: "Voir la documentation",
      },
      openapi: {
        title: "Spécification OpenAPI",
        cta: "Ouvrir openapi.json",
      },
      explorer: {
        title: "Connect Explorer",
        cta: "Essayer dans l'Explorer",
      },
    },
  },
  delegate: {
    sentence:
      "Je dois intégrer Reportei Connect à ce projet. Lis les instructions sur https://app.connect.reportei.com/provision-trial.md et suis les étapes qui y sont décrites.",
    copy: "Copier le prompt",
    copied: "Copié !",
    copiedStatus: "Prompt copié",
  },
  pricing: {
    eyebrow: "Offres et tarifs",
    title: "Grandissez avec vos clients. Connect suit le rythme.",
    copy: `À partir de ${price.base} par mois avec ${price.included} connexions incluses et ${price.extra} par mois par connexion supplémentaire. Sans facturation à l'appel d'API et sans frais de mise en place.`,
    fullTable: "Voir la grille tarifaire complète",
    connectionLine: "1 connexion = 1 compte connecté (par exemple, un profil Instagram).",
    howWeBill: "Comment nous facturons",
    embedTitle: "Offres et tarifs de Reportei Connect",
    fallbackTitle: "Offre Connect",
    fallbackBody: "Consultez les tarifs et simulez votre facture.",
    fallbackCta: "Voir les offres et tarifs",
  },
  faq: {
    title: "Questions fréquentes",
    productGroup: "À propos de Connect",
    pricingGroup: "Tarifs et connexions",
    termsBefore: "Consultez les conditions complètes dans les",
    termsLink: "conditions d'utilisation de Reportei Connect",
    product: [
      {
        q: () => "Que peut-on faire avec Reportei Connect ?",
        a: (n, toolkits) => [
          [`Interroger les métriques de ${n} plateformes marketing, CRM et e-commerce, publier des posts, gérer des annonces et exécuter des actions dans ${num(toolkits)} autres apps de vos clients, le tout via une API.`],
        ],
      },
      {
        q: () => "Dois-je créer et faire valider une app sur chaque plateforme ?",
        a: (n) => [
          [
            `Pour les ${n} intégrations natives (Meta, Google, Instagram, HubSpot et d'autres), non : vous utilisez les apps approuvées de Connect. Pour les toolkits avec OAuth, vous enregistrez les identifiants de votre app une seule fois et Connect gère le flux d'autorisation, conserve les tokens chiffrés et les renouvelle quand le fournisseur le permet.`,
          ],
        ],
      },
      {
        q: () => "Mes clients doivent-ils avoir un compte Reportei ?",
        a: () => [
          ["Non. Votre client autorise les comptes sur un écran Connect et continue d'utiliser uniquement votre produit."],
        ],
      },
      {
        q: () => "Comment les tokens de mes clients sont-ils stockés ?",
        a: () => [
          ["Connect stocke les identifiants chiffrés et ne les utilise que pour les requêtes et actions autorisées."],
        ],
      },
      {
        q: () => "Puis-je l'implémenter avec un agent IA ?",
        a: () => [
          [
            "Oui. Le prompt de la section ",
            { link: "ia", text: "Implémentez avec l'IA" },
            " guide Claude Code, Cursor ou Codex pour implémenter l'intégration dans votre projet.",
          ],
        ],
      },
    ],
    pricing: [
      {
        q: () => "Toutes les intégrations sont-elles incluses dans l'offre ?",
        a: () => [
          ["Oui. Elles sont toutes dans la même offre, au même prix par connexion."],
        ],
      },
      {
        q: () => "Comment le montant facturé est-il calculé ?",
        a: () => [
          [
            `L'offre coûte ${price.base} par mois avec ${price.included} connexions actives incluses et ${price.extra} par mois par connexion supplémentaire, sans facturation au volume d'appels. Les détails se trouvent dans `,
            { link: "billing", text: "Comment nous facturons" },
            ".",
          ],
        ],
      },
      {
        q: () => "Puis-je essayer sans carte bancaire ?",
        a: () => [
          ["Oui. L'essai dure 15 jours, sans carte bancaire."],
        ],
      },
      {
        q: () => "Puis-je résilier à tout moment ?",
        a: () => [
          ["Oui. La résiliation prend effet à la fin du cycle de facturation en cours."],
        ],
      },
    ],
  },
  cta: {
    title: "Voyez Connect appliqué à votre produit.",
    copy: "Essayez-le pendant 15 jours sans carte, ou présentez votre cas à notre équipe.",
    signup: "Commencer l'essai gratuit",
    demo: "Réserver une démo",
  },
  integrationsPage: {
    eyebrow: "Intégrations",
    title: (n) => `${num(n)} plateformes dans une API pour votre produit`,
    copy: (n, toolkits) =>
      `Les métriques de ${n} plateformes de médias payants, réseaux sociaux, CRM et e-commerce dans le même format, et des actions dans ${num(toolkits)} autres apps avec les toolkits.`,
    popular: "API les plus demandées",
    apiOf: (platform) => `API ${platform}`,
    catalog: "Catalogue complet",
    comparisons: "Comparatifs",
    versus: (competitor) => `Connect ou ${competitor}`,
  },
  toolkits: {
    breadcrumb: "Toolkits",
    breadcrumbLabel: "Fil d'Ariane",
    home: {
      eyebrow: "Toolkits",
      title: (n) => `Au-delà des données : ${num(n)} apps que votre produit pilote`,
      copy: (tools) =>
        `${tools} tools que votre produit et vos agents IA exécutent sur le compte de votre client, via la même API.`,
      flows: [
        "Un agent média lit le ROAS dans Meta Ads et envoie une alerte sur Slack ou WhatsApp.",
        "Un SaaS de vente met à jour les opportunités dans Capsule et ouvre des tâches dans Jira ou Asana.",
        "Un agent e-commerce croise les commandes Mercado Livre et les ventes Shopify avec les campagnes publicitaires.",
      ],
      cta: (n) => `Voir les ${num(n)} toolkits`,
    },
    hub: {
      metaTitle: (n, tools) => `Toolkits Reportei Connect : ${n} apps et ${tools} tools via une API`,
      metaDescription: (n, tools) =>
        `WhatsApp, Notion, Jira, Stripe et ${n - 4} autres apps : ${tools} tools que votre produit et vos agents IA exécutent sur les comptes de vos clients.`,
      eyebrow: "Toolkits",
      h1: (n) => `${n} apps que votre produit et vos agents IA pilotent via une API`,
      copy: "Votre client connecte son compte une seule fois. Votre système envoie des messages, crée des tâches, lit des contacts et planifie des réunions en appelant les tools par le même endpoint, sans intégrer l'API de chaque app.",
      toolCount: (n) => (n === 1 ? "1 tool" : `${n} tools`),
      stats: (n, tools) => `${n} toolkits · ${tools} tools`,
    },
    categories: {
      communication: "Communication",
      crm: "CRM et ventes",
      marketing: "Marketing",
      email_marketing: "Emailing",
      ecommerce: "E-commerce",
      finance: "Finance et paiements",
      support: "Support client",
      project_management: "Gestion de projet",
      productivity: "Productivité",
      scheduling: "Prise de rendez-vous",
      analytics: "Analytics",
      file_storage: "Fichiers",
      developer_tools: "Outils pour développeurs",
    },
    auth: {
      api_key: {
        label: "Clé d'API",
        body: "Votre client colle la clé de l'app sur un écran de Connect, ou votre système envoie la clé avec POST /api/customer-toolkits, sans écran.",
      },
      basic: {
        label: "Identifiant et mot de passe",
        body: "Votre client saisit les identifiants de l'app sur un écran de Connect, ou votre système les envoie avec POST /api/customer-toolkits, sans écran.",
      },
      oauth2: {
        label: "OAuth avec l'app de votre produit",
        body: (slug) =>
          `Vous enregistrez une fois l'app OAuth de votre produit, avec POST /api/merchants/credentials/${slug}, et votre client autorise le compte sur un écran de consentement. Connect renouvelle le token avant son expiration.`,
      },
    },
    hostParams: (params) => `À la connexion, votre client indique aussi ${params} : l'adresse de son compte sur l'API de l'app.`,
    toolkit: {
      metaTitle: (name) => `API ${name} pour SaaS et agents IA`,
      h1: (name) => `${name} dans votre produit et vos agents IA, via une API`,
      signup: "Essai gratuit",
      docs: "Voir la documentation",
      trial: "15 jours d'essai. Sans carte bancaire.",
      sampleCaption: (tool) => `Exemple : la tool « ${tool} » sur un compte connecté par votre client.`,
      howEyebrow: "Fonctionnement",
      howTitle: (name) => `Du client connecté au premier appel à ${name}.`,
      steps: (name) => [
        {
          title: "Votre client connecte son compte",
          body: `Votre système ouvre une session Connect pour le toolkit et votre client connecte son compte ${name}. Vous recevez l'id de la connexion.`,
        },
        {
          title: "Votre produit appelle la tool",
          body: "Un POST sur /api/tools/{tool}/execute avec l'id de la connexion et les arguments. En cas de succès, Connect conserve le statut et le corps de la réponse de l'app.",
        },
        {
          title: "Connect s'occupe du reste",
          body: "Il stocke l'identifiant chiffré, renouvelle les tokens des connexions OAuth qui le permettent et enregistre les exécutions dans un journal d'audit consultable via l'API.",
        },
      ],
      useCasesEyebrow: "Cas d'usage",
      useCasesTitle: (name) => `Ce que votre produit fait avec ${name}.`,
      connectEyebrow: "Connexion",
      connectTitle: "Comment votre client connecte son compte",
      toolsEyebrow: "Tools",
      toolsTitle: (name, n) => `${n} tools ${name}`,
      seeAllTools: (n) => `Voir les ${n} tools`,
      faqTitle: (name) => `Questions sur le toolkit ${name}`,
      faq: (name, tools, modes) => [
        {
          q: `Dois-je intégrer l'API ${name} moi-même ?`,
          a: `Non. Connect fournit ${tools} tools ${name} décrites et prêtes. Votre client connecte son compte et votre système appelle chaque tool par le même endpoint, avec le même format de requête.`,
        },
        {
          q: `Comment mon client connecte-t-il son compte ${name} ?`,
          a: `Avec le mode accepté par le toolkit : ${modes}. Connect stocke l'identifiant chiffré et ne le renvoie jamais à votre système.`,
        },
        {
          q: "Est-ce compatible avec les agents IA ?",
          a: "Oui. L'input de chaque tool est décrit en JSON Schema, que votre agent utilise directement comme définition de tool. L'agent choisit la tool et les arguments, et votre système fait l'appel à Connect.",
        },
        {
          q: "Mon client doit-il avoir un compte Reportei ?",
          a: "Non. Votre client connecte son compte sur un écran de Connect, ou votre système envoie l'identifiant via l'API, et il continue d'utiliser uniquement votre produit.",
        },
      ],
      relatedTitle: "Toolkits de la même catégorie",
      allToolkits: (n) => `Voir les ${n} toolkits`,
      officialDocs: (name) => `Documentation officielle de ${name}`,
    },
    toolsPage: {
      metaTitle: (name, n) => `${name} : les ${n} tools de l'API`,
      metaDescription: (name, n, examples) =>
        `Les ${n} tools du toolkit ${name} sur Reportei Connect : ${examples} et plus. Chacune avec ses paramètres et un exemple d'appel.`,
      h1: (name) => `Tools ${name}`,
      copy: (name, n) =>
        `Les ${n} opérations ${name} que votre produit exécute sur le compte de votre client via Connect. Elles utilisent toutes le même endpoint, POST /api/tools/{tool}/execute.`,
    },
    tool: {
      metaTitle: (tool, name) => `API ${name} : ${tool}`,
      metaSuffix: (name) => `Exécutez-la sur le compte ${name} de votre client via Reportei Connect.`,
      h1: (tool, name) => `${tool} avec l'API ${name}`,
      requestTitle: "L'appel",
      requestCopy:
        "Votre système envoie l'id de la connexion de votre client et les arguments de la tool. Les headers sont les mêmes que pour toute l'API Connect : le token de votre produit et celui de votre client.",
      responseTitle: "La réponse",
      responseCopy:
        "En cas de succès, Connect conserve le statut et le corps de la réponse de l'app. Les erreurs HTTP renvoyées par l'app utilisent l'objet {error, api_error} ; l'authentification ou la validation peuvent échouer avant l'exécution. Le header X-Toolkit-Execution-Id identifie l'exécution enregistrée, consultable avec GET /api/tools/executions/{uuid}.",
      paramsTitle: "Paramètres",
      paramsNote: "Les descriptions des paramètres suivent la documentation officielle de l'app, en anglais.",
      columns: { name: "Paramètre", type: "Type", required: "Obligatoire", description: "Description" },
      yes: "Oui",
      no: "Non",
      values: "Valeurs :",
      noParams: "Cette tool ne prend aucun argument.",
      connectionsTitle: "Connexions possibles",
      connectionsCopy: (name) =>
        `Votre client connecte son compte ${name} une seule fois, avec l'un des modes ci-dessous. La même connexion sert à toutes les tools du toolkit.`,
      aiTitle: "Prête pour les agents IA",
      aiCopy: (slug) =>
        `L'input de cette tool est un JSON Schema, disponible via GET /api/tools/${slug}. Il devient la définition de tool de votre agent sans conversion.`,
      identifier: "Identifiant",
      otherTools: (name) => `Autres tools ${name}`,
    },
  },
  features: {
    home: {
      eyebrow: "Fonctionnalités",
      title: "Lisez des données, publiez, gérez des annonces et exécutez des actions via la même API",
      copy: (tools) =>
        `Métriques normalisées, publication sur les réseaux sociaux, gestion des annonces et ${tools} actions prêtes à l'emploi dans les comptes connectés de vos clients.`,
      cards: {
        posts: "Publiez sur Instagram, Facebook, Threads, LinkedIn, Pinterest et YouTube Shorts.",
        ads: "Créez des campagnes et des publicités Meta Ads, Google Ads et TikTok Ads pour vos clients. Sur Meta Ads, boostez aussi des posts et gérez ce qui est en ligne.",
        metrics: (n) => `Chiffres, graphiques et tableaux de ${n} plateformes au même format.`,
        toolkits: (tools, toolkits) =>
          `Exécutez ${num(tools)} actions dans ${num(toolkits)} apps comme WhatsApp, Slack, Notion, Jira et Mercado Livre via la même API.`,
      },
      seeAll: (area) => `Tout ${area}`,
      toolkitsCta: () => "Voir tous les Toolkits",
    },
    nav: "Fonctionnalités",
    breadcrumbLabel: "Fil d'Ariane",
    areas: {
      posts: {
        name: "Posts",
        metaTitle: "API de publication sur les réseaux sociaux pour SaaS",
        metaDescription: "Publiez carrousels, reels, stories, épingles et Shorts sur les comptes Instagram, Facebook, Threads, LinkedIn, Pinterest et YouTube de vos clients via une API.",
        h1: "Publiez sur les réseaux de vos clients via une API",
        intro: "Votre client connecte ses comptes une seule fois. Votre produit publie sur Instagram, Facebook, Threads, LinkedIn, Pinterest et YouTube Shorts par le même endpoint, et suit chaque publication jusqu'au bout.",
      },
      ads: {
        name: "Ads",
        metaTitle: "API Meta Ads, Google Ads et TikTok Ads pour créer et gérer des publicités",
        metaDescription: "Créez campagnes, ensembles et publicités dans le Meta Ads, le Google Ads et le TikTok Ads de vos clients, boostez des posts, ciblez des audiences et modifiez les budgets via une API.",
        h1: "Créez et gérez les publicités Meta Ads, Google Ads et TikTok Ads de vos clients via une API",
        intro: "Tout est créé en pause, chaque écriture est idempotente et un échec en cours de route annule ce qui avait déjà été créé. Votre produit pilote le compte publicitaire du client sans passer par la revue d'app de Meta.",
      },
      metrics: {
        name: "Metrics",
        metaTitle: "API de métriques marketing pour SaaS",
        metaDescription: (n) => `Les métriques de ${n} plateformes marketing, CRM et e-commerce de vos clients via une API : chiffres, graphiques, tableaux et comparaison de périodes.`,
        h1: "Les métriques marketing de vos clients via une API",
        intro: "Votre client connecte ses comptes et votre produit interroge chiffres, graphiques et tableaux au même format, sur n'importe quelle plateforme du catalogue, immédiatement ou par webhook.",
      },
      llm: {
        name: "LLM",
        metaTitle: "API LLM au format OpenAI avec vos clés",
        metaDescription: "Appelez les modèles d'OpenAI, d'Anthropic et de Meta au format de l'API OpenAI, avec votre clé pour chaque fournisseur, streaming, fallback et tools.",
        h1: "OpenAI, Anthropic et Meta dans une seule API, avec vos clés",
        intro: "Un endpoint au format chat completions d'OpenAI pour les modèles des trois fournisseurs. Chaque appel utilise la clé enregistrée pour ce fournisseur, et changer de modèle revient à changer une chaîne.",
      },
    },
    hub: {
      capabilities: "Ce que vous pouvez faire",
      integrations: "Métriques par plateforme",
      integrationsCopy: "Le catalogue de chaque plateforme, avec ce que vous pouvez interroger et l'identifiant de chaque métrique.",
      models: "Modèles disponibles",
      otherAreas: "Autres fonctionnalités",
      sampleCaption: (title) => `Exemple : ${title}.`,
      sampleLink: "Voir la page",
    },
    capability: {
      h1: (title) => `${title} via l'API`,
      metaTitle: (title) => `${title} via l'API`,
      can: "Ce que vous pouvez faire",
      rules: "Règles et limites",
      request: "L'appel",
      fields: "Champs principaux",
      columns: { name: "Champ", type: "Type", required: "Obligatoire", description: "Description" },
      yes: "Oui",
      no: "Non",
      worksWith: "Fonctionne avec",
      useCases: "Pour qui",
      faq: "Questions fréquentes",
      related: "Voir aussi",
      seeAll: (area) => `Voir tout ce que vous pouvez faire avec ${area}`,
      signup: "Essai gratuit",
      docs: "Voir la documentation",
    },
    metricsIntegration: {
      metaTitle: (name) => `API des métriques ${name}`,
      metaDescription: (name, n, examples) => `${n} métriques ${name} de vos clients via une API : ${examples} et plus. Chiffres, graphiques et tableaux au même format.`,
      h1: (name) => `Métriques ${name} via l'API`,
      intro: (name, n) => `Votre client connecte son compte ${name} et votre produit interroge ${n} métriques par le même endpoint que les autres plateformes. Chaque métrique a un identifiant (reference_key) qui figure dans l'appel.`,
      groups: { number_v1: "Chiffres", chart_v1: "Graphiques", datatable_v1: "Tableaux", datagrid_v1: "Tableaux" },
      count: (n) => (n === 1 ? "1 métrique" : `${n} métriques`),
      sampleCaption: (title) => `Exemple : la métrique « ${title} » d'un compte connecté.`,
      comparisonCaption: (title) => `Exemple : « ${title} » en octobre, comparé à septembre.`,
      examplesTitle: (name) => `Plus d'exemples d'appels ${name}`,
      examplesCopy: "Le même endpoint pour chaque type de métrique. Les champs metrics et dimensions de chaque élément viennent du catalogue de la plateforme (GET /api/metrics/{integration_slug}).",
      exampleKinds: { chart_v1: "Graphique", datatable_v1: "Tableau", number_v1: "Chiffre" },
      others: "Métriques d'autres plateformes",
    },
    llmModel: {
      metaTitle: (name) => `API ${name} avec votre clé`,
      metaDescription: (name, provider) => `Appelez ${name}, de ${provider}, au format de l'API OpenAI via Reportei Connect, avec votre propre clé, le streaming et un fallback vers d'autres modèles.`,
      h1: (name) => `${name} via l'API, avec votre clé`,
      intro: (name, provider) => `${name} est un modèle de ${provider}. Avec Connect, vous l'appelez au format chat completions d'OpenAI, avec la clé enregistrée chez ${provider}, et passez à un autre modèle en changeant seulement le champ model.`,
      specs: { provider: "Fournisseur", context: "Fenêtre de contexte", output: "Sortie maximale", tools: "Tools (function calling)", vision: "Images en entrée", tokens: (n) => `${n} tokens` },
      sampleCaption: "L'appel au format OpenAI. La clé du fournisseur est la vôtre, enregistrée une fois dans Connect.",
      others: "Autres modèles",
    },
  },
}
