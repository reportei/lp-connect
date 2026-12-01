import { PRICING, money } from "@/lib/pricing"

// A paragraph with inline links. `link` names a destination the component resolves for the current locale.
export type Rich = (string | { link: "ia" | "precos" | "terms" | "billing"; text: string })[]

// `integrations` counts the native integrations, the ones with metrics; `toolkits` counts the toolkits.
type Faq = { q: (integrations: number) => string; a: (integrations: number, toolkits: number) => Rich[] }
const faqs = (items: Faq[]) => items

const num = (value: number) => value.toLocaleString("pt-BR")

// The plan's price in this language's currency, from the single source in lib/pricing.ts.
const price = {
  base: money("BRL", PRICING.BRL.base),
  extra: money("BRL", PRICING.BRL.extra),
  included: PRICING.BRL.included,
}

// Strings that reach client components must be plain data, so those use {placeholders} filled by `fill`.
export const pt = {
  meta: {
    homeTitle: (total: number) => `API de dados de marketing: integre ${num(total)} plataformas | Reportei Connect`,
    homeDescription: (n: number, toolkits: number) =>
      `Integre ${num(n + toolkits)} plataformas ao seu software com uma única API: métricas de ${n} plataformas de marketing, CRM e e-commerce e ações em mais ${num(toolkits)} apps dos seus clientes.`,
    softwareDescription: (n: number) =>
      `API para levar ao seu produto as métricas de ${n} plataformas de marketing, CRM e e-commerce dos seus clientes.`,
    integrationsTitle: (n: number) => `Integrações do Reportei Connect: ${num(n)} plataformas em uma API`,
    integrationsDescription: (n: number) =>
      `Meta Ads, Google Ads, Instagram, RD Station, HubSpot, WhatsApp, Slack e mais: as ${num(n)} plataformas que o seu produto acessa por uma única API.`,
    ogImageAlt: (n: number) => `Reportei Connect: ${num(n)} integrações em uma API`,
  },
  language: {
    label: "Idioma",
  },
  header: {
    nav: {
      practice: "Na prática",
      integrations: "Integrações",
      clients: "Clientes",
      ai: "Com IA",
      pricing: "Preços",
      docs: "Documentação",
    },
    login: "Entrar",
    signup: "Começar teste grátis",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
  },
  footer: {
    tagline: (n: number, toolkits: number) =>
      `Métricas de ${n} plataformas de marketing, CRM e e-commerce e ações em mais ${num(toolkits)} apps, em uma API para o seu sistema.`,
    product: "Produto",
    company: "Empresa",
    apis: "APIs",
    developers: "Desenvolvedores",
    whatIs: "O que é",
    practice: "Na prática",
    integrations: "Integrações",
    pricing: "Planos e preços",
    faq: "Perguntas frequentes",
    about: "Sobre o Reportei",
    stories: "Histórias de clientes",
    comparisons: "Comparativos",
    contact: "Contato",
    allIntegrations: "Todas as integrações",
    toolkits: "Toolkits",
    guides: "Guias de APIs",
    docs: "Documentação",
    ai: "Implementar com IA",
    signup: "Começar teste grátis",
    copyright: (year: number) => `© ${year} Reportei Connect. Um produto do Reportei.`,
    terms: "Termos de serviço",
  },
  hero: {
    title: (total: number) => `Conecte seu SaaS ou agente de IA a ${num(total)} plataformas com 1 API.`,
    copy: (n: number, toolkits: number, tools: number) =>
      `Métricas normalizadas de ${n} plataformas de marketing e ${num(tools)} ações em ${num(toolkits)} apps dos seus clientes, sem meses de aprovação na Meta e no Google.`,
    signup: "Começar teste grátis",
    demo: "Agendar demonstração",
    trial: "15 dias grátis, sem cartão de crédito e sem limite de clientes ou conexões.",
    buildWith: "Implemente com",
    seePrompt: "Ver o prompt",
  },
  productShots: {
    heading: "Por dentro do Connect",
    tabsLabel: "Telas do Connect",
    enlarge: "Ampliar captura de {label} em nova aba",
    metrics: {
      label: "Métricas",
      alt: "Interface real do Explorer: métrica de alcance do Meta Ads selecionada, com o payload enviado e a resposta da API.",
      caption: "Escolha as métricas, veja a resposta real da API e copie o código em cURL, Node.js, Python ou PHP.",
    },
    posts: {
      label: "Posts",
      alt: "Painel de posts do Connect: publicações de um cliente no Instagram com tipo, status e data de publicação.",
      caption:
        "Acompanhe cada post publicado nas contas dos seus clientes pela API, com tipo, status e horário de publicação.",
    },
    ads: {
      label: "Ads",
      alt: "Painel de anúncios do Connect: campanhas e conjuntos do Meta Ads de um cliente com objetivo, status e orçamento.",
      caption: "Veja campanhas, conjuntos e anúncios criados pela API, com status e orçamento de cada um.",
    },
  },
  clients: {
    heading: "Empresas que já usam o Reportei Connect",
    newTab: (name: string) => `${name} (abre em nova aba)`,
    caseLabel: (name: string) => `Case ${name}`,
  },
  whatIs: {
    title: "O que é o Reportei Connect?",
    copy: (n: number, toolkits: number, tools: number) =>
      `Uma única API para o seu SaaS ou agente de IA ler métricas de ${n} plataformas de marketing, publicar, gerenciar anúncios e executar ${num(tools)} ações em outros ${num(toolkits)} apps dos seus clientes.`,
    about:
      "Criado pelo Reportei, que tem mais de 10 anos de experiência em relatórios de marketing e atende mais de 10 mil clientes ativos.",
  },
  apiDemo: {
    eyebrow: "Na prática",
    title: "Uma chamada à API, o resultado na conta do seu cliente.",
    copy: "Veja o que você envia ao Connect e o que acontece do outro lado, em cada parte da API.",
    tabsLabel: "Partes da API",
    footnote: "Valores ilustrativos. O contrato completo de cada endpoint está na",
    footnoteLink: "documentação da API",
    placeholders: {
      accountKey: "<chave da sua conta>",
      customerToken: "<token do cliente>",
      metaConnection: "<conexão Meta Ads>",
    },
    metrics: {
      label: "Métricas",
      step: "Consultar",
      title: "Peça as métricas de uma conta conectada",
      body: "Escolha a conexão, o período e as métricas. A resposta vem no mesmo formato em qualquer integração.",
      inProduct: "No seu produto",
      account: "Meta Ads do seu cliente · setembro",
      reach: "Alcance total",
      reachHint: "pessoas viram os anúncios pelo menos uma vez",
    },
    ads: {
      label: "Anúncios",
      panel: "Na conta de anúncios do seu cliente",
      campaign: "Campanha",
      adset: "Conjunto",
      ad: "Anúncio",
      traffic: "Tráfego",
      placements: "Facebook e Instagram",
      offer: "Até 50% off",
      shopNow: "Comprar agora",
      adName: "Black Friday, imagem",
      budget: "R$ {amount}/dia",
      was: "R$ {amount}",
      inReview: "Em análise",
      active: "Ativo",
      running: "Rodando",
      create: {
        step: "Criar",
        title: "Crie a campanha, o conjunto e o anúncio numa chamada",
        body: "Tudo nasce pausado e só é ativado no último passo.",
      },
      adjust: {
        step: "Ajustar",
        title: "Mude orçamento e status sem abrir o gerenciador",
        body: "Repita a chamada com a mesma Idempotency-Key sem duplicar nada.",
      },
      track: {
        step: "Acompanhar",
        title: "Saiba quando a plataforma aprovou",
        body: "Seu produto mostra se o anúncio está em análise, rodando ou recusado.",
      },
    },
    posts: {
      label: "Publicações",
      instagramPanel: "No Instagram do seu cliente",
      facebookPanel: "Na página do seu cliente",
      brand: "Minha Marca",
      handle: "minha_marca",
      caption: "Coleção de verão #verao",
      facebookCaption: "Coleção de verão chegando às lojas",
      firstComment: "Link na bio!",
      now: "Agora",
      nowPublic: "Agora · Público",
      publishing: "Publicando…",
      like: "Curtir",
      comment: "Comentar",
      share: "Compartilhar",
      statusPublishing: "Publicando",
      statusPublished: "Publicado",
      publish: {
        step: "Publicar",
        title: "Publique no Instagram do seu cliente",
        body: "Envie a legenda e a mídia. O Connect publica pela conta que o cliente conectou.",
      },
      track: {
        step: "Acompanhar",
        title: "Saiba quando o post foi ao ar",
        body: "A resposta traz o status de cada mídia e o link do post publicado.",
      },
      facebook: {
        step: "Facebook",
        title: "A mesma chamada para a página do Facebook",
        body: "Troque a integração e o mesmo formato publica na página do cliente.",
      },
    },
  },
  howItWorks: {
    title: "Como funciona na prática",
    copy: "Das contas dos seus clientes às funcionalidades do seu sistema.",
    steps: [
      {
        title: "Conecte as contas",
        body: (n: number) => `Escolha entre ${num(n)} integrações e gere um link para o seu cliente autorizar as contas em segundos.`,
      },
      {
        title: "Chame a API (ou deixe seu agente chamar)",
        body: () => "Leia métricas normalizadas, publique posts, gerencie anúncios ou execute ações nas contas conectadas.",
      },
      {
        title: "Coloque no ar em dias",
        body: () => "Entregue dashboards, automações ou agentes de IA no seu produto sem perder meses mantendo integrações.",
      },
    ],
  },
  problems: {
    eyebrow: "O que fica com a gente",
    title: "O trabalho que você não precisa fazer.",
    copy: "Manter integrações funcionando para centenas de contas é o que consome o time.",
    items: [
      { problem: "Aprovação de app em cada plataforma", solution: "Nas integrações nativas, você usa os apps do Connect, já aprovados pelas plataformas." },
      { problem: "Um fluxo de OAuth por rede", solution: "Você gera um link e seu cliente autoriza as contas numa tela do Connect." },
      { problem: "Tokens que expiram", solution: "O Connect renova os tokens nas integrações que permitem renovação." },
      { problem: "Conexões que caem sem aviso", solution: "Seu sistema recebe um webhook quando uma conexão muda de status." },
      { problem: "Cada API devolve um formato", solution: "As métricas de todas as plataformas chegam no mesmo formato." },
      { problem: "APIs que mudam o tempo todo", solution: "Versões novas e campos depreciados ficam com o time do Reportei." },
    ],
  },
  caseStudy: {
    badge: "Case de cliente",
    title: "A Leadster passou a mostrar aos clientes quanto custa cada lead em cada canal.",
    body: "Com o Reportei Connect, o Super Dashboard cruza os leads dos chatbots com Google Ads, Meta Ads e LinkedIn Ads.",
    readCase: "Ler o case completo",
    watch: "Assistir à apresentação",
  },
  carousel: {
    roledescription: "carrossel",
    label: "Telas do Super Dashboard Leadster",
    previous: "Slide anterior",
    next: "Próximo slide",
    slides: [
      "Super Dashboard Leadster - Customização de eventos e investimentos por conversão",
      "Campanhas Google Ads com métricas detalhadas de investimento e conversão",
      "Visão consolidada por canal - Google Ads, LinkedIn Ads e Meta Ads",
      "Investimentos por conversão com custo por lead e taxa de conversão",
      "Análise completa de campanhas com métricas de todos os canais",
    ],
  },
  networks: {
    title: "{n} integrações para o seu produto",
    copy: "Métricas de mídia paga, redes sociais, CRM e e-commerce, e ações em apps como WhatsApp, Slack e ClickUp.",
    searchLabel: "Buscar integração",
    searchPlaceholder: "Ex.: Google Ads, HubSpot ou Shopify",
    filterLabel: "Filtrar integrações por categoria",
    all: "Todas ({n})",
    found: { one: "1 integração encontrada", other: "{n} integrações encontradas" },
    seeAll: "Ver todas as {n} integrações",
    showAll: "Mostrar as {n} encontradas",
    toolkitBadge: "Toolkit",
    toolkitHint: "Executa ações, sem métricas",
  },
  // Keys are the category ids in lib/integrations.ts.
  categories: {
    "Mídia paga": "Mídia paga",
    "Redes sociais": "Redes sociais",
    "Analytics e SEO": "Analytics e SEO",
    "Marketing e CRM": "Marketing e CRM",
    Atendimento: "Atendimento e comunicação",
    "E-commerce e vendas": "E-commerce e vendas",
    Financeiro: "Financeiro",
    Produtividade: "Produtividade",
    "Ferramentas de dev": "Ferramentas de dev",
  },
  // Only the names that change between languages; brand names stay as they are.
  integrationNames: {} as Record<string, string>,
  ai: {
    eyebrow: "Implemente com IA",
    title: "Seu agente de código faz a integração.",
    copy: "Copie o prompt e cole no Claude Code, Cursor ou Codex. O agente abre o seu cadastro, lê a especificação da API e implementa a integração.",
    windowTitle: "seu-projeto · agente de código",
    promptEcho: "> Preciso integrar o Reportei Connect neste projeto…",
    transcript: [
      "Lendo app.connect.reportei.com/provision-trial.md",
      "Link de cadastro enviado. Aguardando você criar a conta",
      "Conta criada. Chave salva em CONNECT_API_KEY no .env",
      "Lendo a especificação em /openapi.json",
      "Criando customers e o link de conexão no backend",
      "Teste rápido: puxando métricas de uma conta conectada",
    ],
    transcriptCaption:
      "Exemplo do que o agente faz ao seguir o prompt: lê as instruções, espera o cadastro, guarda a chave no .env, lê a especificação e implementa a integração.",
    resources: {
      docs: {
        title: "Documentação da API",
        cta: "Ver documentação",
      },
      openapi: {
        title: "Especificação OpenAPI",
        cta: "Abrir openapi.json",
      },
      explorer: {
        title: "Connect Explorer",
        cta: "Testar no Explorer",
      },
    },
  },
  delegate: {
    sentence:
      "Preciso integrar o Reportei Connect neste projeto. Leia as instruções em https://app.connect.reportei.com/provision-trial.md e siga o passo a passo descrito lá.",
    copy: "Copiar prompt",
    copied: "Copiado!",
    copiedStatus: "Prompt copiado",
  },
  pricing: {
    eyebrow: "Planos e preços",
    title: "Cresça com seus clientes. O Connect acompanha.",
    copy: `A partir de ${price.base}/mês com ${price.included} conexões incluídas e ${price.extra}/mês por conexão adicional. Sem cobrança por chamada de API e sem custo de implantação.`,
    fullTable: "Ver tabela completa de preços",
    connectionLine: "1 conexão = 1 conta conectada (ex.: um perfil do Instagram).",
    howWeBill: "Como cobramos",
    embedTitle: "Planos e preços do Reportei Connect",
    fallbackTitle: "Plano Connect",
    fallbackBody: "Veja os valores e simule quanto você pagaria.",
    fallbackCta: "Ver planos e preços",
  },
  faq: {
    title: "Perguntas frequentes",
    productGroup: "Sobre o Connect",
    pricingGroup: "Preços e conexões",
    termsBefore: "Consulte as condições completas nos",
    termsLink: "termos de serviço do Reportei Connect",
    product: faqs([
      {
        q: () => "O que dá para fazer com o Reportei Connect?",
        a: (n: number, toolkits: number): Rich[] => [
          [`Consultar métricas de ${n} plataformas de marketing, CRM e e-commerce, publicar posts, gerenciar anúncios e executar ações em mais ${num(toolkits)} apps dos seus clientes, tudo por uma API.`],
        ],
      },
      {
        q: () => "Preciso criar e aprovar um app em cada plataforma?",
        a: (n: number): Rich[] => [
          [
            `Nas ${n} integrações nativas (Meta, Google, Instagram, RD Station etc.), não: você já sai usando os apps aprovados do Connect. Nos toolkits com OAuth, você cadastra as credenciais do seu app uma única vez e o Connect cuida do fluxo de autorização, guarda os tokens criptografados e renova quando o provedor permite.`,
          ],
        ],
      },
      {
        q: () => "Meus clientes precisam ter conta no Reportei?",
        a: (): Rich[] => [
          ["Não. Seu cliente autoriza as contas numa tela do Connect e continua usando só o seu produto."],
        ],
      },
      {
        q: () => "Como os tokens dos meus clientes ficam guardados?",
        a: (): Rich[] => [
          ["O Connect guarda as credenciais criptografadas e as usa só nas consultas e ações autorizadas."],
        ],
      },
      {
        q: () => "Posso implementar com um agente de IA?",
        a: (): Rich[] => [
          [
            "Sim. O prompt da seção ",
            { link: "ia", text: "Implemente com IA" },
            " orienta Claude Code, Cursor ou Codex a implementar a integração no seu projeto.",
          ],
        ],
      },
    ]),
    pricing: faqs([
      {
        q: () => "Todas as integrações estão incluídas no plano?",
        a: (): Rich[] => [
          ["Sim. Todas estão no mesmo plano, com o mesmo preço por conexão."],
        ],
      },
      {
        q: () => "Como é calculado o valor da cobrança?",
        a: (): Rich[] => [
          [
            `O plano custa ${price.base}/mês com ${price.included} conexões ativas incluídas e ${price.extra}/mês por conexão adicional, sem cobrança por volume de chamadas. Os detalhes estão em `,
            { link: "billing", text: "Como cobramos" },
            ".",
          ],
        ],
      },
      {
        q: () => "Posso testar sem cartão de crédito?",
        a: (): Rich[] => [
          ["Sim. São 15 dias de teste, sem cartão de crédito."],
        ],
      },
      {
        q: () => "Posso cancelar a qualquer momento?",
        a: (): Rich[] => [
          ["Sim. O cancelamento vale ao final do ciclo de cobrança vigente."],
        ],
      },
    ]),
  },
  cta: {
    title: "Veja o Connect aplicado ao seu produto.",
    copy: "Teste por 15 dias sem cartão, ou mostre seu cenário ao nosso time.",
    signup: "Começar teste grátis",
    demo: "Agendar demonstração",
  },
  integrationsPage: {
    eyebrow: "Integrações",
    title: (n: number) => `${num(n)} plataformas em uma API para o seu produto`,
    copy: (n: number, toolkits: number) =>
      `Métricas de ${n} plataformas de mídia paga, redes sociais, CRM e e-commerce no mesmo formato, e ações em mais ${num(toolkits)} apps com os toolkits.`,
    popular: "APIs mais procuradas",
    apiOf: (platform: string) => `API do ${platform}`,
    catalog: "Catálogo completo",
    comparisons: "Comparativos",
    versus: (competitor: string) => `Connect ou ${competitor}`,
  },
  toolkits: {
    breadcrumb: "Toolkits",
    breadcrumbLabel: "Trilha",
    home: {
      eyebrow: "Toolkits",
      title: (n: number) => `Além dos dados: ${num(n)} apps que o seu produto opera`,
      copy: (tools: string) =>
        `São ${tools} tools que o seu produto e os seus agentes de IA executam na conta do cliente, pela mesma API.`,
      flows: [
        "Agente de mídia lê o ROAS no Meta Ads e envia um alerta no Slack ou no WhatsApp.",
        "SaaS de vendas cria ou atualiza negócios no Agendor e abre tarefas no Jira ou no Asana.",
        "Agente de e-commerce cruza os pedidos do Mercado Livre e as vendas do Shopify com as campanhas de anúncios.",
      ],
      cta: (n: number) => `Ver os ${num(n)} toolkits`,
    },
    hub: {
      metaTitle: (n: number, tools: string) => `Toolkits do Reportei Connect: ${n} apps e ${tools} tools por uma API`,
      metaDescription: (n: number, tools: string) =>
        `WhatsApp, Notion, Jira, Stripe e mais ${n - 4} apps: ${tools} tools que o seu produto e os seus agentes de IA executam na conta dos clientes.`,
      eyebrow: "Toolkits",
      h1: (n: number) => `${n} apps que o seu produto e os seus agentes de IA operam por uma API`,
      copy: "Seu cliente conecta a conta do app uma vez. Seu sistema envia mensagens, cria tarefas, lê contatos e agenda reuniões chamando as tools pelo mesmo endpoint, sem implementar a API de cada app.",
      toolCount: (n: number) => (n === 1 ? "1 tool" : `${n} tools`),
      stats: (n: number, tools: string) => `${n} toolkits · ${tools} tools`,
    },
    categories: {
      communication: "Comunicação",
      crm: "CRM e vendas",
      marketing: "Marketing",
      email_marketing: "E-mail marketing",
      ecommerce: "E-commerce",
      finance: "Finanças e pagamentos",
      support: "Atendimento",
      project_management: "Gestão de projetos",
      productivity: "Produtividade",
      scheduling: "Agendamento",
      analytics: "Analytics",
      file_storage: "Arquivos",
      developer_tools: "Ferramentas de desenvolvimento",
    } as Record<string, string>,
    auth: {
      api_key: {
        label: "Chave de API",
        body: "O cliente cola a chave do app numa tela do Connect, ou o seu sistema envia a chave por POST /api/customer-toolkits, sem tela.",
      },
      basic: {
        label: "Usuário e senha",
        body: "O cliente informa as credenciais do app numa tela do Connect, ou o seu sistema as envia por POST /api/customer-toolkits, sem tela.",
      },
      oauth2: {
        label: "OAuth com o app do seu produto",
        body: (slug: string) =>
          `Você cadastra o app OAuth do seu produto uma vez, em POST /api/merchants/credentials/${slug}, e o cliente autoriza a conta numa tela de consentimento. O Connect renova o token quando ele está para vencer.`,
      },
    },
    hostParams: (params: string) =>
      `Na conexão, o cliente informa também ${params}: o endereço da conta dele na API do app.`,
    toolkit: {
      metaTitle: (name: string) => `API do ${name} para SaaS e agentes de IA`,
      h1: (name: string) => `${name} no seu produto e nos seus agentes de IA, por uma API`,
      signup: "Começar teste grátis",
      docs: "Ver documentação",
      trial: "15 dias para testar. Sem cartão de crédito.",
      sampleCaption: (tool: string) => `Exemplo: a tool "${tool}" numa conta conectada pelo seu cliente.`,
      howEyebrow: "Como funciona",
      howTitle: (name: string) => `Do cliente conectado à primeira chamada no ${name}.`,
      steps: (name: string) => [
        {
          title: "O cliente conecta a conta",
          body: `Seu sistema abre uma sessão do Connect para o toolkit e o cliente conecta a conta do ${name}. Você recebe o id da conexão.`,
        },
        {
          title: "Seu produto chama a tool",
          body: "Um POST em /api/tools/{tool}/execute com o id da conexão e os argumentos. Em caso de sucesso, o Connect preserva o status e o corpo da resposta do app.",
        },
        {
          title: "O Connect cuida do resto",
          body: "Guarda a credencial criptografada, renova tokens quando a conexão usa OAuth com suporte a renovação e registra as execuções numa trilha de auditoria consultável pela API.",
        },
      ],
      useCasesEyebrow: "Para que usar",
      useCasesTitle: (name: string) => `O que o seu produto faz com o ${name}.`,
      connectEyebrow: "Conexão",
      connectTitle: "Como o seu cliente conecta a conta",
      toolsEyebrow: "Tools",
      toolsTitle: (name: string, n: number) => `${n} tools do ${name}`,
      seeAllTools: (n: number) => `Ver as ${n} tools`,
      faqTitle: (name: string) => `Perguntas sobre o toolkit do ${name}`,
      faq: (name: string, tools: number, modes: string) => [
        {
          q: `Preciso implementar a API do ${name}?`,
          a: `Não. O Connect já traz ${tools} tools do ${name} descritas e prontas. Seu cliente conecta a conta e o seu sistema chama cada tool pelo mesmo endpoint, com o mesmo formato de requisição.`,
        },
        {
          q: `Como o cliente conecta a conta do ${name}?`,
          a: `Pelo modo que o toolkit aceita: ${modes}. O Connect guarda a credencial criptografada e nunca a devolve ao seu sistema.`,
        },
        {
          q: "Funciona com agentes de IA?",
          a: "Sim. O input de cada tool é descrito em JSON Schema, que o seu agente usa direto como definição de tool. O agente escolhe a tool e os argumentos, e o seu sistema faz a chamada ao Connect.",
        },
        {
          q: "Meu cliente precisa ter conta no Reportei?",
          a: "Não. O cliente conecta a conta numa tela do Connect, ou o seu sistema envia a credencial pela API, e ele continua usando só o seu produto.",
        },
      ],
      relatedTitle: "Toolkits da mesma categoria",
      allToolkits: (n: number) => `Ver os ${n} toolkits`,
      officialDocs: (name: string) => `Documentação oficial do ${name}`,
    },
    toolsPage: {
      metaTitle: (name: string, n: number) => `${name}: as ${n} tools da API`,
      metaDescription: (name: string, n: number, examples: string) =>
        `As ${n} tools do toolkit ${name} no Reportei Connect: ${examples} e mais. Cada uma com os parâmetros e um exemplo de chamada.`,
      h1: (name: string) => `Tools do ${name}`,
      copy: (name: string, n: number) =>
        `As ${n} operações do ${name} que o seu produto executa na conta do cliente pelo Connect. Todas usam o mesmo endpoint, POST /api/tools/{tool}/execute.`,
    },
    tool: {
      metaTitle: (tool: string, name: string) => `API do ${name}: ${tool}`,
      metaSuffix: (name: string) => `Execute na conta do ${name} do seu cliente pelo Reportei Connect.`,
      h1: (tool: string, name: string) => `${tool} no ${name}, por uma API`,
      requestTitle: "A chamada",
      requestCopy:
        "Seu sistema envia o id da conexão do cliente e os argumentos da tool. Os headers são os mesmos de toda a API do Connect: o token do seu produto e o token do cliente.",
      responseTitle: "A resposta",
      responseCopy:
        "Em caso de sucesso, o Connect preserva o status e o corpo da resposta do app. Erros HTTP retornados pelo app usam o envelope {error, api_error}; falhas de autenticação ou validação podem ocorrer antes da execução. O header X-Toolkit-Execution-Id identifica a execução registrada, consultável em GET /api/tools/executions/{uuid}.",
      paramsTitle: "Parâmetros",
      paramsNote: "As descrições dos parâmetros seguem a documentação oficial do app, em inglês.",
      columns: { name: "Parâmetro", type: "Tipo", required: "Obrigatório", description: "Descrição" },
      yes: "Sim",
      no: "Não",
      values: "Valores:",
      noParams: "Esta tool não recebe argumentos.",
      connectionsTitle: "Conexões possíveis",
      connectionsCopy: (name: string) =>
        `O seu cliente conecta a conta do ${name} uma vez, por um dos modos abaixo. A mesma conexão serve para todas as tools do toolkit.`,
      aiTitle: "Pronta para agentes de IA",
      aiCopy: (slug: string) =>
        `O input desta tool é um JSON Schema, disponível em GET /api/tools/${slug}. Ele vira a definição de tool do seu agente sem conversão.`,
      identifier: "Identificador",
      otherTools: (name: string) => `Outras tools do ${name}`,
    },
  },
  features: {
    home: {
      eyebrow: "Funcionalidades",
      title: "Leia dados, publique, gerencie anúncios e execute ações pela mesma API",
      copy: (tools: string) =>
        `Métricas normalizadas, publicação em redes sociais, gestão de anúncios e ${tools} ações prontas nas contas conectadas dos seus clientes.`,
      cards: {
        posts: "Publique no Instagram, Facebook, Threads, LinkedIn, Pinterest e YouTube Shorts.",
        ads: "Crie campanhas e anúncios no Meta Ads, no Google Ads e no TikTok Ads dos seus clientes. No Meta Ads, também impulsione posts e gerencie o que está no ar.",
        metrics: (n: number) => `Números, gráficos e tabelas de ${n} plataformas no mesmo formato.`,
        toolkits: (tools: number, toolkits: number) =>
          `Execute ${num(tools)} ações em ${num(toolkits)} apps como WhatsApp, Slack, Notion, Jira e Mercado Livre pela mesma API.`,
      },
      seeAll: (area: string) => `Tudo de ${area}`,
      toolkitsCta: (n: number) => "Ver todos os Toolkits",
    },
    nav: "Funcionalidades",
    breadcrumbLabel: "Trilha",
    areas: {
      posts: {
        name: "Posts",
        metaTitle: "API de publicação em redes sociais para SaaS",
        metaDescription: "Publique carrossel, reels, stories, pins e Shorts nas contas dos seus clientes no Instagram, Facebook, Threads, LinkedIn, Pinterest e YouTube por uma API.",
        h1: "Publique nas redes dos seus clientes por uma API",
        intro: "Seu cliente conecta as contas uma vez. Seu produto publica no Instagram, no Facebook, no Threads, no LinkedIn, no Pinterest e no YouTube Shorts pelo mesmo endpoint, e acompanha cada publicação até o fim.",
      },
      ads: {
        name: "Ads",
        metaTitle: "API de Meta Ads, Google Ads e TikTok Ads para criar e gerenciar anúncios",
        metaDescription: "Crie campanhas, conjuntos e anúncios no Meta Ads, no Google Ads e no TikTok Ads dos seus clientes, impulsione posts, segmente públicos e edite orçamentos por uma API.",
        h1: "Crie e gerencie anúncios no Meta Ads, no Google Ads e no TikTok Ads dos seus clientes por uma API",
        intro: "Tudo nasce pausado, toda escrita é idempotente e uma falha no meio desfaz o que já tinha sido criado. Seu produto opera a conta de anúncios do cliente sem passar pela revisão de app da Meta.",
      },
      metrics: {
        name: "Metrics",
        metaTitle: "API de métricas de marketing para SaaS",
        metaDescription: (n: number) => `Métricas de ${n} plataformas de marketing, CRM e e-commerce dos seus clientes por uma API: números, gráficos, tabelas e comparação de períodos.`,
        h1: "Métricas de marketing dos seus clientes por uma API",
        intro: "Seu cliente conecta as contas e seu produto consulta números, gráficos e tabelas no mesmo formato, de qualquer plataforma do catálogo, na hora ou por webhook.",
      },
      llm: {
        name: "LLM",
        metaTitle: "API de LLM no formato da OpenAI com a sua chave",
        metaDescription: "Chame modelos da OpenAI, da Anthropic e da Meta no formato da API da OpenAI, com a sua chave de cada provedor, streaming, fallback e tools.",
        h1: "OpenAI, Anthropic e Meta numa API só, com a sua chave",
        intro: "Um endpoint no formato de chat completions da OpenAI para os modelos dos três provedores. A chamada usa a chave que você cadastrou em cada provedor, e trocar de modelo é trocar uma string.",
      },
    },
    hub: {
      capabilities: "O que dá para fazer",
      integrations: "Métricas por plataforma",
      integrationsCopy: "O catálogo de cada plataforma, com o que dá para consultar e o identificador de cada métrica.",
      models: "Modelos disponíveis",
      otherAreas: "Outras funcionalidades",
      sampleCaption: (title: string) => `Exemplo: ${title}.`,
      sampleLink: "Ver a página",
    },
    capability: {
      h1: (title: string) => `${title} pela API`,
      metaTitle: (title: string) => `${title} pela API`,
      can: "O que dá para fazer",
      rules: "Regras e limites",
      request: "A chamada",
      fields: "Campos principais",
      columns: { name: "Campo", type: "Tipo", required: "Obrigatório", description: "Descrição" },
      yes: "Sim",
      no: "Não",
      worksWith: "Funciona com",
      useCases: "Para quem",
      faq: "Perguntas frequentes",
      related: "Relacionadas",
      seeAll: (area: string) => `Ver tudo que dá para fazer em ${area}`,
      signup: "Começar teste grátis",
      docs: "Ver documentação",
    },
    metricsIntegration: {
      metaTitle: (name: string) => `Métricas do ${name} pela API`,
      metaDescription: (name: string, n: number, examples: string) => `${n} métricas do ${name} dos seus clientes por uma API: ${examples} e mais. Números, gráficos e tabelas no mesmo formato.`,
      h1: (name: string) => `Métricas do ${name} pela API`,
      intro: (name: string, n: number) => `Seu cliente conecta a conta do ${name} e seu produto consulta ${n} métricas pelo mesmo endpoint das outras plataformas. Cada métrica tem um identificador (reference_key) que vai na chamada.`,
      groups: { number_v1: "Números", chart_v1: "Gráficos", datatable_v1: "Tabelas", datagrid_v1: "Tabelas" } as Record<string, string>,
      count: (n: number) => (n === 1 ? "1 métrica" : `${n} métricas`),
      sampleCaption: (title: string) => `Exemplo: a métrica "${title}" de uma conta conectada.`,
      comparisonCaption: (title: string) => `Exemplo: "${title}" em outubro, comparado a setembro.`,
      examplesTitle: (name: string) => `Mais exemplos de chamadas no ${name}`,
      examplesCopy: "O mesmo endpoint para cada tipo de métrica. Os campos metrics e dimensions de cada item vêm do catálogo da plataforma (GET /api/metrics/{integration_slug}).",
      exampleKinds: { chart_v1: "Gráfico", datatable_v1: "Tabela", number_v1: "Número" } as Record<string, string>,
      others: "Métricas de outras plataformas",
    },
    llmModel: {
      metaTitle: (name: string) => `API do ${name} com a sua chave`,
      metaDescription: (name: string, provider: string) => `Chame o ${name}, da ${provider}, no formato da API da OpenAI pelo Reportei Connect, com a sua própria chave, streaming e fallback para outros modelos.`,
      h1: (name: string) => `${name} pela API, com a sua chave`,
      intro: (name: string, provider: string) => `O ${name} é um modelo da ${provider}. Pelo Connect, você chama ele no formato de chat completions da OpenAI, com a chave que cadastrou na ${provider}, e troca para outro modelo mudando só o campo model.`,
      specs: { provider: "Provedor", context: "Janela de contexto", output: "Saída máxima", tools: "Tools (function calling)", vision: "Imagens na entrada", tokens: (n: string) => `${n} tokens` },
      sampleCaption: "A chamada no formato da OpenAI. A chave do provedor é a sua, cadastrada uma vez no Connect.",
      others: "Outros modelos",
    },
  },
}

export type Messages = typeof pt
