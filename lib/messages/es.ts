import type { Messages, Rich } from "@/lib/messages/pt"
import { FREE_CONNECTIONS, money, paidTierPrices } from "@/lib/pricing"

const num = (value: number) => value.toLocaleString("es-ES")

// The plan's price in this language's currency, from the single source in lib/pricing.ts.
const price = {
  free: FREE_CONNECTIONS,
  highest: money("USD", paidTierPrices("USD")[0]),
  lowest: money("USD", paidTierPrices("USD").slice(-1)[0]),
}

export const es: Messages = {
  meta: {
    homeTitle: (total: number) => `API de datos de marketing: integra ${num(total)} plataformas | Reportei Connect`,
    homeDescription: (n, toolkits) =>
      `Conecta tu SaaS o agente de IA a ${num(n + toolkits)} plataformas con una API: métricas, posts, anuncios y acciones en las apps de tus clientes.`,
    softwareDescription: (n) =>
      `API para llevar a tu producto las métricas de ${n} plataformas de marketing, CRM y e-commerce de tus clientes.`,
    integrationsTitle: (n) => `Conecta tu producto a ${num(n)} plataformas con una API`,
    integrationsDescription: (n) =>
      `Meta Ads, Google Ads, Instagram, HubSpot, Shopify, WhatsApp, Slack y más: las ${num(n)} plataformas a las que tu producto accede con una única API.`,
    ogImageAlt: (n) => `Reportei Connect: ${num(n)} integraciones en una API`,
  },
  language: {
    label: "Idioma",
  },
  header: {
    nav: {
      practice: "En la práctica",
      integrations: "Integraciones",
      clients: "Clientes",
      ai: "Con IA",
      pricing: "Precios",
      docs: "Documentación",
    },
    login: "Iniciar sesión",
    signup: "Empezar prueba gratis",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
  },
  footer: {
    tagline: (n, toolkits) =>
      `Una API para que tu SaaS o agente de IA se conecte a ${num(n + toolkits)} plataformas.`,
    product: "Producto",
    company: "Empresa",
    apis: "APIs",
    developers: "Desarrolladores",
    whatIs: "Qué es",
    practice: "En la práctica",
    integrations: "Integraciones",
    pricing: "Planes y precios",
    faq: "Preguntas frecuentes",
    about: "Sobre Reportei",
    stories: "Casos de clientes",
    comparisons: "Comparativas",
    contact: "Contacto",
    allIntegrations: "Todas las integraciones",
    toolkits: "Toolkits",
    guides: "Guías de APIs",
    docs: "Documentación",
    ai: "Implementar con IA",
    signup: "Empezar prueba gratis",
    copyright: (year) => `© ${year} Reportei Connect. Un producto de Reportei.`,
    terms: "Términos de servicio",
  },
  hero: {
    title: (total) => `Conecta tu SaaS o agente de IA a ${num(total)} plataformas con 1 API.`,
    copy: (n, toolkits, tools) =>
      `Métricas de ${n} plataformas de marketing sin esperar la aprobación de Meta y Google, y ${num(tools)} acciones en ${num(toolkits)} apps.`,
    signup: "Empezar prueba gratis",
    demo: "Agendar una demo",
    trial: "15 días gratis. Sin tarjeta de crédito.",
    buildWith: "Impleméntalo con",
    seePrompt: "Ver el prompt",
  },
  productShots: {
    heading: "Connect por dentro",
    tabsLabel: "Pantallas de Connect",
    enlarge: "Ampliar la captura de {label} en una pestaña nueva",
    metrics: {
      label: "Métricas",
      alt: "Interfaz real del Explorer: métrica de alcance de Meta Ads seleccionada, con el payload enviado y la respuesta de la API.",
      caption: "Elige las métricas, mira la respuesta real de la API y copia el código en cURL, Node.js, Python o PHP.",
    },
    posts: {
      label: "Posts",
      alt: "Panel de posts de Connect: publicaciones de un cliente en Instagram con tipo, estado y fecha de publicación.",
      caption:
        "Sigue cada post publicado en las cuentas de tus clientes a través de la API, con tipo, estado y hora de publicación.",
    },
    ads: {
      label: "Ads",
      alt: "Panel de anuncios de Connect: campañas y conjuntos de Meta Ads de un cliente con objetivo, estado y presupuesto.",
      caption: "Mira las campañas, los conjuntos y los anuncios creados por la API, con el estado y el presupuesto de cada uno.",
    },
  },
  clients: {
    heading: "Empresas que ya usan Reportei Connect",
    newTab: (name) => `${name} (se abre en una pestaña nueva)`,
    caseLabel: (name) => `Caso ${name}`,
  },
  whatIs: {
    title: "¿Qué es Reportei Connect?",
    copy: () =>
      `Una sola API para que tu SaaS o agente de IA lea métricas, publique, anuncie y ejecute acciones en las apps de tus clientes.`,
    about:
      "Creado por Reportei, con más de 10 años de experiencia en informes de marketing y más de 10 mil clientes activos.",
  },
  apiDemo: {
    eyebrow: "En la práctica",
    title: "Una llamada a la API, el resultado en la cuenta de tu cliente.",
    copy: "Mira lo que envías a Connect y lo que ocurre del otro lado, en cada parte de la API.",
    tabsLabel: "Partes de la API",
    footnote: "Valores ilustrativos. El contrato completo de cada endpoint está en la",
    footnoteLink: "documentación de la API",
    placeholders: {
      accountKey: "<clave de tu cuenta>",
      customerToken: "<token del cliente>",
      metaConnection: "<conexión de Meta Ads>",
    },
    metrics: {
      label: "Métricas",
      step: "Consultar",
      title: "Pide las métricas de una cuenta conectada",
      body: "Elige la conexión, el período y las métricas. La respuesta llega en el mismo formato para cualquier integración.",
      inProduct: "En tu producto",
      account: "Meta Ads de tu cliente · septiembre",
      reach: "Alcance total",
      reachHint: "personas vieron los anuncios al menos una vez",
    },
    ads: {
      label: "Anuncios",
      panel: "En la cuenta publicitaria de tu cliente",
      campaign: "Campaña",
      adset: "Conjunto",
      ad: "Anuncio",
      traffic: "Tráfico",
      placements: "Facebook e Instagram",
      offer: "Hasta 50% off",
      shopNow: "Comprar ahora",
      adName: "Black Friday, imagen",
      budget: "R$ {amount}/día",
      was: "R$ {amount}",
      inReview: "En revisión",
      active: "Activo",
      running: "En circulación",
      create: {
        step: "Crear",
        title: "Crea la campaña, el conjunto y el anuncio en una llamada",
        body: "Todo nace pausado y solo se activa en el último paso.",
      },
      adjust: {
        step: "Ajustar",
        title: "Cambia presupuesto y estado sin abrir el administrador",
        body: "Repite la llamada con la misma Idempotency-Key sin duplicar nada.",
      },
      track: {
        step: "Seguir",
        title: "Entérate cuando la plataforma lo aprobó",
        body: "Tu producto muestra si el anuncio está en revisión, en circulación o rechazado.",
      },
    },
    posts: {
      label: "Publicaciones",
      instagramPanel: "En el Instagram de tu cliente",
      facebookPanel: "En la página de tu cliente",
      brand: "Mi Marca",
      handle: "mi_marca",
      caption: "Colección de verano #verano",
      facebookCaption: "La colección de verano llega a las tiendas",
      firstComment: "¡Link en la bio!",
      now: "Ahora",
      nowPublic: "Ahora · Público",
      publishing: "Publicando…",
      like: "Me gusta",
      comment: "Comentar",
      share: "Compartir",
      statusPublishing: "Publicando",
      statusPublished: "Publicado",
      publish: {
        step: "Publicar",
        title: "Publica en el Instagram de tu cliente",
        body: "Envía el texto y el contenido multimedia. Connect publica con la cuenta que el cliente conectó.",
      },
      track: {
        step: "Seguir",
        title: "Entérate cuando el post salió al aire",
        body: "La respuesta trae el estado de cada archivo y el enlace del post publicado.",
      },
      facebook: {
        step: "Facebook",
        title: "La misma llamada para la página de Facebook",
        body: "Cambia la integración y el mismo formato publica en la página del cliente.",
      },
    },
  },
  howItWorks: {
    title: "Cómo funciona en la práctica",
    steps: [
      {
        title: "Conecta las cuentas",
        body: (n) => `Elige la plataforma y envía a tu cliente el enlace para autorizar las cuentas.`,
      },
      {
        title: "Llama a la API o usa tu agente",
        body: () => "Lee métricas, publica posts, gestiona anuncios o ejecuta acciones.",
      },
      {
        title: "Lánzalo en días",
        body: () => "Entrega dashboards, automatizaciones o agentes de IA sin mantener integraciones.",
      },
    ],
  },
  problems: {
    eyebrow: "De lo que nos encargamos",
    title: "El trabajo que no tienes que hacer.",
    copy: "Mantener las integraciones funcionando para cientos de cuentas es lo que consume al equipo.",
    items: [
      { problem: "Aprobación de la app en cada plataforma", solution: "Las integraciones nativas usan las apps de Connect, ya aprobadas por las plataformas." },
      { problem: "Un flujo de OAuth por red", solution: "Generas un enlace y tu cliente autoriza las cuentas en una pantalla de Connect." },
      { problem: "Tokens que caducan", solution: "Connect renueva los tokens en las integraciones que lo admiten." },
      { problem: "Conexiones que se caen sin aviso", solution: "Tu sistema recibe un webhook cuando una conexión cambia de estado." },
      { problem: "Cada API devuelve un formato", solution: "Las métricas de las integraciones nativas llegan en el mismo formato." },
      { problem: "APIs que cambian todo el tiempo", solution: "Las versiones nuevas y los campos obsoletos quedan a cargo del equipo de Reportei." },
    ],
  },
  caseStudy: {
    badge: "Caso de cliente",
    title: "Leadster ahora muestra a sus clientes cuánto cuesta cada lead en cada canal.",
    body: "Con Reportei Connect, su Super Dashboard cruza los leads de los chatbots con Google Ads, Meta Ads y LinkedIn Ads.",
    readCase: "Leer el caso completo (en portugués)",
    watch: "Ver la presentación",
  },
  carousel: {
    roledescription: "carrusel",
    label: "Pantallas del Super Dashboard de Leadster",
    previous: "Diapositiva anterior",
    next: "Diapositiva siguiente",
    slides: [
      "Super Dashboard de Leadster - personalización de eventos e inversión por conversión",
      "Campañas de Google Ads con métricas detalladas de inversión y conversión",
      "Vista consolidada por canal - Google Ads, LinkedIn Ads y Meta Ads",
      "Inversión por conversión con costo por lead y tasa de conversión",
      "Análisis completo de campañas con métricas de todos los canales",
    ],
  },
  networks: {
    title: "{n} plataformas para tu producto",
    copy: "Métricas de medios pagados, redes sociales, CRM y e-commerce, y acciones en apps como WhatsApp, Slack y ClickUp.",
    searchLabel: "Buscar integración",
    searchPlaceholder: "Ej.: Google Ads, HubSpot o Shopify",
    filterLabel: "Filtrar integraciones por categoría",
    all: "Todas",
    found: { one: "1 integración encontrada", other: "{n} integraciones encontradas" },
    seeAll: "Explorar las plataformas",
    showAll: "Mostrar las {n} encontradas",
    toolkitBadge: "Toolkit",
    toolkitHint: "Ejecuta acciones, sin métricas",
  },
  categories: {
    "Mídia paga": "Medios pagados",
    "Redes sociais": "Redes sociales",
    "Analytics e SEO": "Analítica y SEO",
    "Marketing e CRM": "Marketing y CRM",
    Atendimento: "Atención y comunicación",
    "E-commerce e vendas": "E-commerce y ventas",
    Financeiro: "Finanzas",
    Produtividade: "Productividad",
    "Ferramentas de dev": "Herramientas para desarrolladores",
  },
  integrationNames: {
    "Perfil da Empresa no Google": "Perfil de Empresa de Google",
    "LinkedIn (páginas)": "LinkedIn (páginas)",
    "LinkedIn (perfis pessoais)": "LinkedIn (perfiles personales)",
  },
  ai: {
    eyebrow: "Impleméntalo con IA",
    title: "Tu agente de código hace la integración.",
    copy: "Copia el prompt y pégalo en Claude Code, Cursor o Codex. El agente abre tu registro, lee la especificación de la API e implementa la integración.",
    windowTitle: "tu-proyecto · agente de código",
    promptEcho: "> Necesito integrar Reportei Connect en este proyecto…",
    transcript: [
      "Leyendo app.connect.reportei.com/provision-trial.md",
      "Enlace de registro enviado. Esperando a que crees la cuenta",
      "Cuenta creada. Clave guardada en CONNECT_API_KEY en el .env",
      "Leyendo la especificación en /openapi.json",
      "Creando customers y el enlace de conexión en el backend",
      "Prueba rápida: métricas de una cuenta conectada",
    ],
    transcriptCaption:
      "Ejemplo de lo que hace el agente al seguir el prompt: lee las instrucciones, espera el registro, guarda la clave en el .env, lee la especificación e implementa la integración.",
    resources: {
      docs: {
        title: "Documentación de la API",
        cta: "Ver documentación",
      },
      openapi: {
        title: "Especificación OpenAPI",
        cta: "Abrir openapi.json",
      },
      explorer: {
        title: "Connect Explorer",
        cta: "Probar en el Explorer",
      },
    },
  },
  delegate: {
    sentence:
      "Necesito integrar Reportei Connect en este proyecto. Lee las instrucciones en https://app.connect.reportei.com/provision-trial.md y sigue el paso a paso que se describe allí.",
    copy: "Copiar prompt",
    copied: "¡Copiado!",
    copiedStatus: "Prompt copiado",
  },
  pricing: {
    eyebrow: "Planes y precios",
    title: "Crece con tus clientes. Connect te acompaña.",
    copy: `Gratis hasta ${price.free} conexiones. Después, de ${price.highest} a ${price.lowest} por conexión al mes: cuanto más conectas, menos pagas. Sin costo de implementación.`,
    fullTable: "Ver la tabla completa de precios",
    connectionLine: "1 conexión = 1 cuenta conectada (p. ej., un perfil de Instagram).",
    howWeBill: "Cómo cobramos",
    embedTitle: "Planes y precios de Reportei Connect",
    fallbackTitle: "Plan Connect",
    fallbackBody: "Mira los precios y simula cuánto pagarías.",
    fallbackCta: "Ver planes y precios",
  },
  faq: {
    title: "Preguntas frecuentes",
    productGroup: "Sobre Connect",
    pricingGroup: "Precios y conexiones",
    termsBefore: "Consulta las condiciones completas en los",
    termsLink: "términos de servicio de Reportei Connect",
    product: [
      {
        q: () => "¿Qué puedo hacer con Reportei Connect?",
        a: (n, toolkits) => [
          [`Consultar métricas de ${n} plataformas de marketing, CRM y e-commerce, publicar posts, gestionar anuncios y ejecutar acciones en ${num(toolkits)} apps más de tus clientes, todo con una API.`],
        ],
      },
      {
        q: () => "¿Necesito crear y aprobar una app en cada plataforma?",
        a: (n) => [
          [
            `En las integraciones nativas, no: usas las apps aprobadas de Connect. Los toolkits con OAuth piden la app de tu producto, registrada una vez.`,
          ],
        ],
      },
      {
        q: () => "¿Mis clientes necesitan una cuenta en Reportei?",
        a: () => [
          ["No. Tu cliente autoriza las cuentas en una pantalla de Connect y sigue usando solo tu producto."],
        ],
      },
      {
        q: () => "¿Cómo se guardan los tokens de mis clientes?",
        a: () => [
          ["Connect guarda las credenciales cifradas y las usa solo en las consultas y acciones autorizadas."],
        ],
      },
      {
        q: () => "¿Puedo implementarlo con un agente de IA?",
        a: () => [
          [
            "Sí. El prompt de la sección ",
            { link: "ia", text: "Impleméntalo con IA" },
            " guía a Claude Code, Cursor o Codex para implementar la integración en tu proyecto.",
          ],
        ],
      },
    ],
    pricing: [
      {
        q: () => "¿Todas las integraciones están incluidas en el plan?",
        a: () => [
          ["Sí. Toda conexión cuenta igual, en una integración nativa o en un toolkit, y tiene el mismo precio."],
        ],
      },
      {
        q: () => "¿Cómo se calcula el importe de la factura?",
        a: () => [
          [
            `Hasta ${price.free} conexiones, es gratis. Después, cada conexión cuesta el precio del tramo en que cae, de ${price.highest} a ${price.lowest} al mes. Los detalles están en `,
            { link: "billing", text: "Cómo cobramos" },
            ".",
          ],
        ],
      },
      {
        q: () => "¿Puedo probarlo sin tarjeta de crédito?",
        a: () => [
          [`Sí. Son 15 días de prueba, sin tarjeta de crédito. Después, la cuenta sigue gratis con hasta ${price.free} conexiones funcionando. Para usar más, te suscribes y pagas según la cantidad de conexiones.`],
        ],
      },
      {
        q: () => "¿Puedo cancelar en cualquier momento?",
        a: () => [
          ["Sí. La cancelación se aplica al final del ciclo de facturación vigente."],
        ],
      },
    ],
  },
  cta: {
    title: "Mira Connect aplicado a tu producto.",
    copy: "Pruébalo durante 15 días sin tarjeta, o cuéntale tu caso a nuestro equipo.",
    signup: "Empezar prueba gratis",
    demo: "Agendar una demo",
  },
  integrationsPage: {
    eyebrow: "Integraciones",
    title: (n) => `Conecta tu producto a ${num(n)} plataformas con una API`,
    copy: (n, toolkits) =>
      `Métricas de ${n} plataformas de medios pagados, redes sociales, CRM y e-commerce en el mismo formato, y acciones en ${num(toolkits)} apps más con los toolkits.`,
    popular: "APIs más buscadas",
    apiOf: (platform) => `API de ${platform}`,
    catalog: "Plataformas por categoría",
    catalogNote: (toolkits) => `La lista muestra las integraciones nativas y una parte de los toolkits. Las ${num(toolkits)} apps funcionan con el mismo endpoint.`,
    comparisons: "Comparativas",
    versus: (competitor) => `Connect o ${competitor}`,
  },
  toolkits: {
    breadcrumb: "Toolkits",
    breadcrumbLabel: "Ruta de navegación",
    home: {
      eyebrow: "Toolkits",
      title: (n) => `Más allá de los datos: ${num(n)} apps que tu producto opera`,
      flows: [
        "Un agente de medios lee el ROAS en Meta Ads y avisa por Slack o WhatsApp.",
        "Un SaaS de ventas actualiza oportunidades en Capsule y abre tareas en Jira o Asana.",
        "Un agente de e-commerce cruza pedidos de Mercado Libre y ventas de Shopify con los anuncios.",
      ],
      cta: (n) => "Explorar los toolkits",
    },
    hub: {
      metaTitle: (n, tools) => `Ejecuta ${tools} acciones en ${num(n)} apps con una API`,
      metaDescription: (n, tools) =>
        `WhatsApp, Notion, Jira, Stripe y otras apps: ${tools} acciones que tu producto y tus agentes de IA ejecutan en las cuentas de tus clientes.`,
      eyebrow: "Toolkits",
      h1: (n) => `${num(n)} apps que tu producto y tus agentes de IA operan con una API`,
      copy: "Tu cliente conecta la cuenta de la app una sola vez. Con la misma API, tu producto envía mensajes, crea tareas, lee contactos y agenda reuniones, sin implementar la API de cada app.",
      listName: "Algunos toolkits de Reportei Connect",
      toolCount: (n) => (n === 1 ? "1 tool" : `${n} tools`),
      stats: (n) => `Abajo está una parte de los toolkits. Las ${num(n)} apps de Connect funcionan con el mismo endpoint.`,
      howEyebrow: "Cómo funciona",
      howTitle: "De la conexión del cliente a la primera acción en 3 pasos",
      steps: [
        {
          title: "Tu cliente conecta la cuenta de la app",
          body: "Tu sistema abre una sesión de Connect con el toolkit_slug y envía al cliente al session_link. Con clave de API o usuario y contraseña, la conexión también se hace sin pantalla, con POST /api/customer-toolkits.",
        },
        {
          title: "Tu producto o agente elige la tool",
          body: "GET /api/toolkits/{toolkit_slug}/tools lista las acciones de la app. GET /api/tools/{tool_slug} trae el JSON Schema de los argumentos, que un agente de IA usa como definición de tool.",
        },
        {
          title: "Una llamada ejecuta la acción",
          body: "POST /api/tools/{tool_slug}/execute con la conexión del cliente y los argumentos. La respuesta es la de la app, con el status y el cuerpo tal como llegaron.",
        },
      ],
      sampleCaption: "Ejemplo: la tool jira_get_issue lee una issue en la cuenta de Jira que tu cliente conectó.",
      connectEyebrow: "Conexión",
      connectTitle: "3 formas de que tu cliente conecte la cuenta",
      controlEyebrow: "Control",
      controlTitle: "Cada conexión ejecuta solo lo que tú permites",
      control: [
        "El campo allowed_tools dice qué puede ejecutar la conexión: por tipo de acceso (read, create, update, send, delete) o tool por tool. Sin él, una conexión nueva solo permite lectura.",
        "Una tool fuera de lo que la conexión permite se rechaza con 403 antes de cualquier llamada a la app.",
        "Cada ejecución queda registrada: qué se pidió a la app, qué respondió y cuánto tardó, en GET /api/tools/executions/{uuid}.",
      ],
    },
    categories: {
      communication: "Comunicación",
      crm: "CRM y ventas",
      marketing: "Marketing",
      email_marketing: "Email marketing",
      ecommerce: "E-commerce",
      finance: "Finanzas y pagos",
      support: "Atención al cliente",
      project_management: "Gestión de proyectos",
      productivity: "Productividad",
      scheduling: "Agendamiento",
      analytics: "Analítica",
      file_storage: "Archivos",
      developer_tools: "Herramientas para desarrolladores",
    },
    auth: {
      api_key: {
        label: "Clave de API",
        body: "Tu cliente pega la clave de la app en una pantalla de Connect, o tu sistema envía la clave con POST /api/customer-toolkits, sin pantalla.",
      },
      basic: {
        label: "Usuario y contraseña",
        body: "Tu cliente ingresa las credenciales de la app en una pantalla de Connect, o tu sistema las envía con POST /api/customer-toolkits, sin pantalla.",
      },
      oauth2: {
        label: "OAuth con la app de tu producto",
        body: (slug) =>
          `Registras la app OAuth de tu producto una sola vez, con POST /api/merchants/credentials/${slug}, y tu cliente autoriza la cuenta en una pantalla de consentimiento. Antes de cada ejecución, Connect renueva el token que está por vencer.`,
      },
    },
    hostParams: (params) => `Al conectar, tu cliente también indica ${params}: la dirección de su cuenta en la API de la app.`,
    toolkit: {
      metaTitle: (name) => `API de ${name} para SaaS y agentes de IA`,
      h1: (name) => `${name} en tu producto y en tus agentes de IA, con una API`,
      signup: "Empezar prueba gratis",
      docs: "Ver documentación",
      trial: "15 días de prueba. Sin tarjeta de crédito.",
      sampleCaption: (tool) => `Ejemplo: la tool "${tool}" en una cuenta conectada por tu cliente.`,
      howEyebrow: "Cómo funciona",
      howTitle: (name) => `Del cliente conectado a la primera llamada a ${name}.`,
      steps: (name) => [
        {
          title: "Tu cliente conecta la cuenta",
          body: `Tu sistema abre una sesión de Connect para el toolkit y tu cliente conecta su cuenta de ${name}. Recibes el id de la conexión.`,
        },
        {
          title: "Tu producto llama a la tool",
          body: "Un POST a /api/tools/{tool}/execute con el id de la conexión y los argumentos. Si la llamada tiene éxito, Connect conserva el status y el cuerpo de la respuesta de la app.",
        },
        {
          title: "Connect se encarga del resto",
          body: "Guarda la credencial cifrada, renueva tokens en conexiones OAuth que admiten renovación y registra las ejecuciones en un historial de auditoría disponible por API.",
        },
      ],
      useCasesEyebrow: "Casos de uso",
      useCasesTitle: (name) => `Qué hace tu producto con ${name}.`,
      connectEyebrow: "Conexión",
      connectTitle: "Cómo tu cliente conecta la cuenta",
      toolsEyebrow: "Tools",
      toolsTitle: (name, n) => `${n} tools de ${name}`,
      seeAllTools: (n) => `Ver las ${n} tools`,
      faqTitle: (name) => `Preguntas sobre el toolkit de ${name}`,
      faq: (name, tools, modes) => [
        {
          q: `¿Necesito implementar la API de ${name}?`,
          a: `No. Connect ya trae ${tools} tools de ${name} descritas y listas. Tu cliente conecta la cuenta y tu sistema llama a cada tool por el mismo endpoint, con el mismo formato de solicitud.`,
        },
        {
          q: `¿Cómo conecta mi cliente su cuenta de ${name}?`,
          a: `Con el modo que acepta el toolkit: ${modes}. Connect guarda la credencial cifrada y nunca la devuelve a tu sistema.`,
        },
        {
          q: "¿Funciona con agentes de IA?",
          a: "Sí. El input de cada tool está descrito en JSON Schema, que tu agente usa directamente como definición de tool. El agente elige la tool y los argumentos, y tu sistema hace la llamada a Connect.",
        },
        {
          q: "¿Mi cliente necesita una cuenta en Reportei?",
          a: "No. Tu cliente conecta la cuenta en una pantalla de Connect, o tu sistema envía la credencial por la API, y sigue usando solo tu producto.",
        },
      ],
      relatedTitle: "Toolkits de la misma categoría",
      allToolkits: () => "Ver la lista de toolkits",
      officialDocs: (name) => `Documentación oficial de ${name}`,
    },
    toolsPage: {
      metaTitle: (name, n) => `${name}: las ${n} tools de la API`,
      metaDescription: (name, n, examples) =>
        `Las ${n} tools del toolkit de ${name} en Reportei Connect: ${examples} y más. Cada una con sus parámetros y un ejemplo de llamada.`,
      h1: (name) => `Tools de ${name}`,
      copy: (name, n) =>
        `Las ${n} operaciones de ${name} que tu producto ejecuta en la cuenta de tu cliente con Connect. Todas usan el mismo endpoint, POST /api/tools/{tool}/execute.`,
    },
    tool: {
      metaTitle: (tool, name) => `API de ${name}: ${tool}`,
      metaSuffix: (name) => `Ejecútala en la cuenta de ${name} de tu cliente con Reportei Connect.`,
      h1: (tool, name) => `${tool} en ${name}, con una API`,
      requestTitle: "La llamada",
      requestCopy:
        "Tu sistema envía el id de la conexión de tu cliente y los argumentos de la tool. Los headers son los mismos de toda la API de Connect: el token de tu producto y el token de tu cliente.",
      responseTitle: "La respuesta",
      responseCopy:
        "Si la llamada tiene éxito, Connect conserva el status y el cuerpo de la respuesta de la app. Los errores HTTP devueltos por la app usan el objeto {error, api_error}; la autenticación o validación pueden fallar antes de la ejecución. El header X-Toolkit-Execution-Id identifica la ejecución registrada, disponible en GET /api/tools/executions/{uuid}.",
      paramsTitle: "Parámetros",
      paramsNote: "Las descripciones de los parámetros siguen la documentación oficial de la app, en inglés.",
      columns: { name: "Parámetro", type: "Tipo", required: "Obligatorio", description: "Descripción" },
      yes: "Sí",
      no: "No",
      values: "Valores:",
      noParams: "Esta tool no recibe argumentos.",
      connectionsTitle: "Conexiones posibles",
      connectionsCopy: (name) =>
        `Tu cliente conecta su cuenta de ${name} una sola vez, con uno de los modos de abajo. La misma conexión sirve para todas las tools del toolkit.`,
      aiTitle: "Lista para agentes de IA",
      aiCopy: (slug) =>
        `El input de esta tool es un JSON Schema, disponible en GET /api/tools/${slug}. Se convierte en la definición de tool de tu agente sin conversión.`,
      identifier: "Identificador",
      otherTools: (name) => `Otras tools de ${name}`,
    },
  },
  features: {
    home: {
      eyebrow: "Funcionalidades",
      title: "Lee datos, publica, gestiona anuncios y ejecuta acciones con la misma API",
      cards: {
        posts: "Publica en Instagram, Facebook, Threads, LinkedIn, Pinterest y YouTube Shorts.",
        ads: "Crea anuncios en Meta Ads, Google Ads, TikTok Ads, LinkedIn Ads, Pinterest Ads y ChatGPT Ads. En Meta Ads, impulsa posts y gestiona campañas.",
        metrics: (n) => `Números, gráficos y tablas de ${n} plataformas en el mismo formato.`,
        toolkits: (tools, toolkits) =>
          `${num(tools)} acciones en ${num(toolkits)} apps, como WhatsApp, Slack, Notion y Jira.`,
      },
      seeAll: (area) => `Todo de ${area}`,
      toolkitsCta: () => "Explorar los toolkits",
    },
    nav: "Funcionalidades",
    breadcrumbLabel: "Ruta de navegación",
    areas: {
      posts: {
        name: "Posts",
        metaTitle: "Publica en 6 redes sociales con una API",
        metaDescription: "Publica carruseles, reels, stories, pins y Shorts en las cuentas de tus clientes en Instagram, Facebook, Threads, LinkedIn, Pinterest y YouTube con una API.",
        h1: "Publica en 6 redes sociales de tus clientes con una API",
        intro: "Tu cliente conecta las cuentas una sola vez. Tu producto publica en Instagram, Facebook, Threads, LinkedIn, Pinterest y YouTube Shorts por el mismo endpoint, y sigue cada publicación hasta el final.",
      },
      ads: {
        name: "Ads",
        metaTitle: "Crea anuncios en 6 plataformas: Meta, Google, TikTok y más",
        metaDescription: "Crea campañas, conjuntos y anuncios en Meta Ads, Google Ads, TikTok Ads, LinkedIn Ads, Pinterest Ads y ChatGPT Ads de tus clientes. En Meta Ads, también impulsa posts, pausa campañas y edita presupuestos con una API.",
        h1: "Crea anuncios en 6 plataformas y gestiona campañas de Meta Ads con una API",
        intro: "Todo se crea pausado, cada escritura es idempotente y un fallo a mitad de camino deshace lo que ya se había creado. Tu producto opera la cuenta publicitaria del cliente sin pasar por la revisión de apps de Meta.",
      },
      metrics: {
        name: "Metrics",
        metaTitle: "Consulta métricas de {n} plataformas con una API",
        metaDescription: (n) => `Métricas de ${n} plataformas de marketing, CRM y e-commerce de tus clientes con una API: números, gráficos, tablas y comparación de períodos.`,
        h1: "Consulta las métricas de {n} plataformas de tus clientes con una API",
        intro: "Tu cliente conecta las cuentas y tu producto consulta números, gráficos y tablas en el mismo formato, de cualquier integración nativa, al momento o por webhook.",
      },
      llm: {
        name: "LLM",
        metaTitle: "API de LLM en el formato de OpenAI con tu clave",
        metaDescription: "Llama a modelos de OpenAI, Anthropic y Meta en el formato de la API de OpenAI, con tu clave de cada proveedor, streaming, fallback y tools.",
        h1: "OpenAI, Anthropic y Meta en una sola API, con tu clave",
        intro: "Un endpoint en el formato de chat completions de OpenAI para los modelos de los tres proveedores. Cada llamada usa la clave que registraste en cada proveedor, y cambiar de modelo es cambiar un texto.",
      },
    },
    hub: {
      capabilities: "Qué puedes hacer",
      integrations: "Métricas por plataforma",
      integrationsCopy: "Integraciones con catálogo fijo de métricas. El catálogo de cada una, con el identificador de cada métrica, viene de la API (GET /api/metrics/{integration_slug}).",
      models: "Modelos disponibles",
      otherAreas: "Otras funcionalidades",
      sampleCaption: (title) => `Ejemplo: ${title}.`,
      sampleLink: "Ver la página",
    },
    capability: {
      h1: (title) => `${title} con la API`,
      metaTitle: (title) => `${title} con la API`,
      can: "Qué puedes hacer",
      rules: "Reglas y límites",
      request: "La llamada",
      fields: "Campos principales",
      columns: { name: "Campo", type: "Tipo", required: "Obligatorio", description: "Descripción" },
      yes: "Sí",
      no: "No",
      worksWith: "Funciona con",
      useCases: "Para quién",
      faq: "Preguntas frecuentes",
      related: "Relacionadas",
      seeAll: (area) => `Ver todo lo que puedes hacer con ${area}`,
      signup: "Empezar prueba gratis",
      docs: "Ver documentación",
    },
    llmModel: {
      metaTitle: (name) => `API de ${name} con tu clave`,
      metaDescription: (name, provider) => `Llama a ${name}, de ${provider}, en el formato de la API de OpenAI con Reportei Connect, con tu propia clave, streaming y fallback a otros modelos.`,
      h1: (name) => `${name} con la API, con tu clave`,
      intro: (name, provider) => `${name} es un modelo de ${provider}. Con Connect lo llamas en el formato de chat completions de OpenAI, con la clave que registraste en ${provider}, y cambias a otro modelo modificando solo el campo model.`,
      specs: { provider: "Proveedor", context: "Ventana de contexto", output: "Salida máxima", tools: "Tools (function calling)", vision: "Imágenes de entrada", tokens: (n) => `${n} tokens` },
      sampleCaption: "La llamada en el formato de OpenAI. La clave del proveedor es tuya, registrada una vez en Connect.",
      others: "Otros modelos",
    },
  },
}
