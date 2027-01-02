# AGENTS.md - LP Connect

Landing page do Reportei Connect, com formulário de teste gratuito. A documentação fica em https://developers.reportei.com/connect.

- **Stack:** Next.js com `output: 'export'` (site estático gerado em `out/`)
- **Hospedagem:** Cloudflare Worker `lp-connect` com static assets, conta Reportei
- **URL:** https://reportei.com/connect (desde 27/10/2026). O endereço antigo, https://lp.connect.reportei.com, redireciona com 301 para o caminho equivalente.
- **Ambiente:** roda **direto no host**, sem Docker (mesma exceção do `billing-admin`)

## Endereço e roteamento

- O `next.config.mjs` usa `basePath: '/connect'`. Links e imagens comuns (`<a>`, `<img>`) passam por `withBase()` de `lib/base-path.ts`, porque o Next só prefixa os próprios assets e o `next/link`.
- `worker/index.js` roda antes dos assets: redireciona `lp.connect.reportei.com` para `reportei.com/connect`, força https e tira o prefixo `/connect` antes de ler os arquivos de `out/`.
- As rotas `reportei.com/connect*` e `reportei.com/connect/*` apontam para o Worker `lp-connect`. A primeira tem curinga de propósito: o padrão exato `reportei.com/connect` não casa com `/connect?utm_source=...` e mandava essas visitas para o WordPress, que dava 404. O curinga também pega caminhos como `/connections`, que o Worker devolve intactos para a origem. Foram criadas uma vez na zona `reportei.com` e **não** ficam no `wrangler.toml`, para o token do deploy não precisar de acesso à zona. O domínio `lp.connect.reportei.com` continua ligado ao Worker.
- **Cache:** a zona `reportei.com` usa o APO do Cloudflare para o WordPress, que guarda por até 30 dias qualquer HTML da zona e ignora `Cache-Control`. O Worker responde todo HTML com `cf-edge-cache: no-cache`, a saída documentada do APO, mas em produção ela **não funcionou** (conferido em 01/12/2026): depois de um purge, a página volta a `cf-apo-via: tcache` na segunda visita. Enquanto não houver uma regra de cache na zona tirando `/connect` e `/connect/*` do cache, todo deploy que muda HTML precisa de um purge por URL das páginas alteradas (`POST /zones/{zona}/purge_cache` com `files`, 30 por chamada), senão o visitante segue vendo a versão anterior. O APO também guarda o `/connect/sitemap.xml` e os `.txt` (payload RSC), conferido em 03/12/2026: quando o deploy tira página do ar, muda `noindex` ou muda o sitemap, a lista de purge leva a URL removida ou redirecionada, o `.txt` dela e o sitemap, senão o Googlebot segue recebendo 200 no lugar do 410 ou do 301. O `immutable` em `/_next/static/*` funciona. Para conferir: `curl -sI https://reportei.com/connect` e olhar `cf-apo-via`. No deploy de 01/12/2026 às 21:10 UTC não foi preciso purge. Uma varredura das 6.037 páginas depois dele mostrou: todas com status 200, nenhuma referenciando os dois chunks JS da home que o build novo trocou (os únicos conferidos), e todas as páginas em português e inglês com o link novo de preços no header (as duas de `/teste-gratuito` não têm esse link em nenhum build). Um 404 que estava em cache em `/precos` sumiu em poucos minutos. Antes de limpar, varrer as URLs do `out/` procurando no HTML um trecho que só existe no build novo (um link, um texto ou um chunk que mudou). O nome do CSS não serve de prova: ele ficou igual entre os dois builds. Limpar por URL só as páginas que vierem sem o trecho novo.
- **Redirects do Worker:** `/connect/documentacao` (com barra final, `.html` ou `.txt`) e `lp.connect.reportei.com/documentacao` respondem 301, num salto só, para `https://developers.reportei.com/connect` (mapa `MOVED` em `worker/index.js`). Era uma cópia antiga da documentação, já com canonical para lá; a rota saiu do app. As ações juntadas em 03/12/2026 respondem 301 só em português: `/posts/linkedin-profile-post` vai para `/posts/linkedin-page-post` e `/posts/facebook-stories` para `/posts/instagram-stories` (mapa `MERGED`). Em inglês, espanhol e francês a página de destino também saiu do ar, então esses endereços respondem 410 direto (`GONE`), sem um 301 para um 410. Como o `GONE`, o `MERGED` só age quando o arquivo não existe em `out/`; pelo host antigo são dois saltos. A camada de assets redireciona barra final e `.html` (`/precos/`, `/precos.html`) com 307; o Worker troca por 301 quando o redirect tira a barra ou o `.html`. Um redirect que acrescenta barra (pasta com `index.html`, que o site não tem hoje) segue 307. Nos outros métodos (POST etc.) a camada de assets responde 405.
- **Teste do Worker:** `npm run build && npm run test:worker` roda o `worker/index.js` no runtime real (workerd, pelo Miniflare) com a camada de assets da Cloudflare sobre o `out/`, e confere status, `Location`, `X-Robots-Tag` e a meta robots de cada tipo de endereço (páginas removidas, movidas, juntadas, hubs por idioma, `.txt`, host antigo, este seguido até o fim da cadeia de redirects). O redirect que acrescenta barra é conferido num site temporário com uma pasta, porque o `out/` não tem nenhuma. Rodar antes de mergear qualquer mudança no Worker ou no que fica indexado. Nada é publicado. Não cobre as rotas da zona nem o cache do APO. O teste recusa um `out/` mais antigo que o código (rodar o build de novo) e lê o `compatibility_date` do `wrangler.toml`. O `miniflare` fica em `devDependencies` na versão exata que o `wrangler` usa: ao subir o `wrangler`, subir os dois juntos e rodar o teste. Neste Mac o `wrangler dev` não sobe (esbuild falha com `spawn EBADF`); o teste não depende dele.
- **Payload RSC:** cada página tem um `.txt` ao lado (`/connect/index.txt`, `/connect/precos.txt`) que só o roteador do Next busca. O Worker manda `X-Robots-Tag: noindex` em toda resposta terminada em `.txt`, menos `robots.txt` e `llms*.txt` na raiz.
- **`llms.txt`:** a LP não tem um, e não deve ganhar. O índice para agentes de IA mora só em `https://connect.reportei.com/llms.txt`. Antes de mexer nisso, leia o `docs/features/LLMS.md` do connect.
- No WordPress, o Yoast tem um redirect antigo de `/connect` para `lp.connect`. A rota do Worker passa na frente dele e ele nunca é alcançado. Não precisa remover.
- A tabela de preços é um iframe de `app.connect.reportei.com/prices/embed`. O app só deixa ser emoldurado pelas origens em `EMBED_FRAME_ANCESTORS` (repo `connect-app`, `config/embed.php`). Se a origem da LP não estiver lá, a seção mostra um link para `/prices`.

## Idiomas

O site tem 88 páginas no ar e indexadas, mais as duas de `/teste-gratuito` (`noindex`): 75 em português, 11 em inglês, a home em espanhol (`/connect/es`) e a home em francês (`/connect/fr`). Em inglês ficam a home, os hubs de área (`/en/posts`, `/en/ads`, `/en/metrics`, `/en/llm`), o hub de toolkits (`/en/toolkits`), `/en/pricing`, os três comparativos e o guia. Todo o resto é só em português: lista de integrações, páginas de ação, APIs por plataforma, comparativos em português, guias, case da Leadster.

- **Onde cada página existe:** `PAGES` (`lib/i18n.ts`) lista, para cada página que existe em mais de um idioma ou que um link de outro idioma pode citar, o caminho em cada idioma em que ela existe. Idioma ausente quer dizer que a página não existe nele. As páginas de ação (`/{área}/{slug}`) seguem `CAPABILITY_LOCALES`, hoje só `pt`. Toda versão listada está no ar e é indexada: não existe mais versão "no ar com `noindex`".
- **Traduções fora do ar (03/12/2026):** as traduções rasas, que antes ficavam no ar com `noindex`, saíram do ar e respondem 410 (veja "Sem páginas geradas em série"). Os textos traduzidos ficam no repositório (`lib/messages/{en,es,fr}.ts` e `lib/features/copy/*.json`): uma página volta uma a uma, com o texto revisado por gente, acrescentando o idioma em `PAGES` (ou em `CAPABILITY_LOCALES`), o arquivo de rota e a saída correspondente do `GONE` e da guarda do build.
- **Rotas:** cada idioma é um route group com layout raiz próprio (`app/(pt)`, `app/(en)/en`, `app/(es)/es`, `app/(fr)/fr`), o que permite o `<html lang>` certo. Os arquivos de rota são finos; o conteúdo fica em `components/home-page.tsx`, `components/feature-pages.tsx`, `components/toolkit-pages.tsx` e `components/integrations-page.tsx`, que seguem recebendo o idioma.
- **Textos:** em `lib/messages/{pt,en,es,fr}.ts`. O `pt.ts` define o tipo `Messages`; os outros são tipados por ele, então chave faltando aparece no `npx tsc --noEmit` (o build ignora erros de tipo). Textos que vão para client components usam `{placeholders}` preenchidos por `fill()`, porque função não atravessa a fronteira servidor/cliente.
- **`getMessages()` só no servidor.** Importar de um client component põe os quatro idiomas no bundle. Client components recebem só a fatia de que precisam, por props, e importam `Messages` como `import type`.
- **SEO:** `pageMetadata({ locale, page })` gera `canonical` para a própria página, `og:locale` e o `hreflang` entre os idiomas em que a página existe (`PAGES`), mais `x-default` para o inglês (ou o português, se não houver inglês). Página com uma versão só não leva `hreflang`: hoje a home tem os quatro idiomas, os hubs de área, o de toolkits, a página de preços e os comparativos Zernio e Composio têm `pt-BR` e `en`, e `/integracoes`, as páginas só em inglês (Ayrshare e o guia) e as só em português não têm. O sitemap lista cada versão com os mesmos alternates.
- **Links de navegação:** todo link para uma página de `PAGES` passa por `pageHref(locale, page)`: leva à página no idioma de quem lê quando ela existe nele, senão à versão em inglês, senão à portuguesa (`linkLocale`). Assim, da home em espanhol, o hub de toolkits leva a `/connect/en/toolkits`, os hubs de área a `/connect/en/posts` etc., e a lista de integrações a `/connect/integracoes`, que é também o destino a partir do inglês. Não escrever condicional por idioma no componente. A exceção são as páginas de ação: fora de `CAPABILITY_LOCALES` a ação aparece sem link (cards dos hubs em inglês, ações citadas na home, exemplo do topo do hub), nunca com link para a página em português.
- **Links para o app:** `appUrl(locale, path)` acrescenta `?lang=en|es|fr` fora do português (login, signup, termos, `/prices`). O português segue sem parâmetro.
- **Embed de preços:** `appEmbedUrl(locale, path)` manda `?lang=` sempre, inclusive `pt_BR`. Sem ele, o iframe na página em português seguia o idioma da conta logada ou da sessão de quem visitava, e aparecia em inglês.
- **Seletor de idioma:** `components/language-switcher.tsx`, na navbar e no rodapé. A página passa `page` ao `Header` e ao `Footer` (`languageLinks(page)`): o seletor leva à mesma página nos idiomas em que ela existe e à home do idioma nos outros.
- **Página nova traduzida:** acrescentar a entrada em `PAGES` com o caminho de cada idioma, os textos nos quatro arquivos e um arquivo de rota em cada route group. A página passa `page` ao `pageMetadata`, ao `Header` e ao `Footer`.
- **`lastmod` no sitemap:** levam `lastmod` só as páginas de `DATED` em `app/sitemap.ts`, com a data de `PARTIAL_PAGES_UPDATED`: preços, os comparativos da Zernio, da Composio e da Ayrshare e o guia em inglês. Os outros comparativos em português entram pela lista `portugueseOnly`, sem `lastmod`.

## Texto, fonte e preços

- **A LP vende, a central de ajuda explica.** Cada seção da home tem um título, uma ou duas frases e o CTA. Justificativa, exceção e regra de cobrança não entram: vão para a ajuda ou para a documentação.
- **Home para SaaS e agentes de IA:** a seção de funcionalidades mostra Metrics, Posts, Ads e um card de Toolkits (`HOME_AREAS` em `components/feature-pages.tsx`). LLM fica só no rodapé e nas páginas próprias. A seção de toolkits mostra três fluxos de uso (`toolkits.home.flows`), não logos: cada app citado num fluxo precisa existir como integração nativa ou toolkit sincronizado.
- **Páginas `api-*` em português:** o texto fixo de `components/platform-page.tsx` monta "da Kiwify", "na Kommo", "A Shopify" com `ptArticles()` (`lib/plataformas.ts`). Plataforma de nome feminino leva `feminine: true` (hoje Nuvemshop, Shopify, Hotmart, Kiwify e Kommo); sem o campo, o texto sai no masculino. O `apiOf` de `/integracoes` recebe o mesmo campo.
- **Fonte:** a mesma dupla do reportei.com, Quicksand nos títulos (`h1` a `h4`) e Inter no texto, carregadas em `components/root-document.tsx`.
- **Preços:** os valores ficam em um arquivo só, `lib/pricing.ts`, cópia de `config/billing.php` do `connect-app` (`tiers` e `international.tiers`: faixas progressivas, grátis até 2 conexões, em reais e em dólar). Cada conexão paga o preço da faixa em que cai; `monthlyPrice()` faz a conta e `tierSentence()` e `priceSummary()` montam as frases. Quem cobra é o app: preço novo se troca lá e aqui no mesmo release. Nenhum texto escreve valor à mão; página de preços, comparativos e FAQ montam as frases com `money()` e `monthlyPrice()`. A calculadora continua sendo o embed do app. O preço também aparece em HTML puro (`/precos` e `/en/pricing`) para buscadores e assistentes de IA, que não leem o iframe.
- **"Como cobramos":** o destino do link fica em `lib/links.ts` (`billingHelpUrl`). Enquanto o artigo da central de ajuda não existe, aponta para `/prices` do app.

## Comparativos em inglês

O guia `/en/guides/unified-marketing-apis` e as páginas `/en/{composio,ayrshare,zernio}-alternative` são artigos em `lib/articles/*.ts`, renderizados por `components/article-page.tsx`. O texto aceita `**negrito**` e `[rótulo](url)`.

- **O que se diz do Connect** fica em `lib/articles/connect-facts.ts`, para as quatro páginas não divergirem. Mercado Livre, Mercado Pago, Asaas e Conta Azul são toolkits, não métricas nativas. O Connect não tem servidor MCP hospedado nem agendamento de post. Em Ads, a criação vale para Meta, Google e TikTok; o resto da gestão é só Meta Ads.
- **O que se diz do concorrente** vem do site dele, lido na data de `UPDATED`. Antes de mudar um número, reler as páginas de `sources` e mover a data. Os totais da Zernio são calculados (`zernioPrice`). Hoje as duas réguas são iguais por conta, e as páginas da Zernio dizem isso: `SAME_ACCOUNT_PRICE` (`lib/articles/zernio-alternative.ts`) para o build se uma das duas mudar, para o texto ser reescrito.
- A Composio tem duas páginas de preço; os planos Hobby e Pro são os de `composio.dev/pricing/platform`.

## Catálogo e contagens

O catálogo tem dois tipos de integração: as **nativas** (`INTEGRATIONS` em `lib/integrations.ts`), que trazem métricas, e os **toolkits** (`TOOLKITS` em `lib/toolkits`), que executam ações nos apps do cliente e não trazem métricas.

- `lib/catalog.ts` tem as contagens oficiais: `NATIVE_COUNT` (as nativas de `INTEGRATIONS`), `TOOLKIT_COUNT` (o total de toolkits no ar no Connect, escrito à mão, hoje 1.100) e `CATALOG_COUNT` (a soma, hoje 1.159). `catalogEntries(locale)` alimenta o catálogo da home (`NetworksSection`) e o de `/integracoes`, com a etiqueta "Toolkit", e lista só os toolkits sincronizados em `lib/toolkits`. Só no servidor, porque `lib/toolkits` lê arquivos.
- **Qual contagem usar:** o total é `CATALOG_COUNT` ("1.159 plataformas") e é o único número no rodapé e na descrição da home. `NATIVE_COUNT` ("59 plataformas") só em frase sobre métricas. `TOOLKIT_COUNT` ("1.100 apps") e `HOME_TOOL_COUNT` ("10.090 ações") em frase sobre ações. Nunca escrever o número fixo no texto, e formatar com `num()` ou `formatNumber()` para o separador de milhar de cada idioma.
- **Quantidade de páginas não é tamanho do produto:** `TOOLKITS.length` (100 toolkits sincronizados), as tools sincronizadas (1.184) e `METRICS_INTEGRATIONS.length` (55 com catálogo de métricas) medem o site. Não entram em título, H1, meta description nem frase de venda. A lista pode mostrar só esses itens, mas sem dizer "os 100 toolkits": o hub de toolkits diz que a lista mostra uma parte dos toolkits e que os 1.100 funcionam pelo mesmo endpoint. A contagem de tools de um toolkit ("13 tools") e o `numberOfItems` do JSON-LD da lista podem usar o número real. O mesmo vale para link que leva a uma dessas listas: "Explorar as plataformas" ou "Explorar os toolkits", nunca "Ver as 1.159 integrações" ou "Ver os 1.100 toolkits", porque a lista não tem todos.
- **Vocabulário:** "plataformas" para o total (1.159); "integrações nativas" para as 59 que trazem métricas; "apps" e "ações" para os toolkits ("10.090 ações em 1.100 apps"); "toolkit" é o conjunto de ações de um app e "tool" só aparece na documentação técnica. Em preço, "conexão" é a conta ativa de um cliente numa integração nativa ou num toolkit, todas com o mesmo preço. O cliente de demonstração não conta. Depois do teste, a conta segue no plano grátis (até 2 conexões, sem prazo) ou assina e paga pela quantidade.
- **Home enxuta:** a seção de integrações da home mostra 12 cards no celular e 20 a partir do tablet (`MOBILE_LIMIT` e `DESKTOP_LIMIT` em `components/networks-section.tsx`) e manda o resto para `/integracoes`. Não voltar a listar o catálogo inteiro na home.
- Nativa nova: entrada em `INTEGRATIONS` e logo em `public/images/integrations/{logo}.svg`. Toolkit novo: só o sync descrito abaixo, sem página própria. A categoria de cada toolkit no filtro vem de `TOOLKIT_GROUPS` em `lib/catalog.ts`.
- As imagens de compartilhamento `public/og.png` (pt) e `public/og-{en,es,fr}.png` têm o número escrito nelas, em Quicksand. Ao mudar o catálogo, as quatro precisam de versão nova e o `v` delas em `ogImageBase` (`lib/seo.ts`) sobe, senão o X segue mostrando a antiga.

## Sem páginas geradas em série (ação manual do Google, 03/12/2026)

Em 03/12/2026 o Google aplicou ao reportei.com inteiro uma ação manual por "conteúdo superficial com pouco ou nenhum valor agregado". O reportei.com e o /flux/ saíram da busca. O motivo provável eram as 5.540 páginas de toolkits e tools geradas a partir das specs, mais do que todo o resto do site. Elas foram tiradas do ar no PR `fix/remover-pseo-toolkits`.

- **O que saiu (o Worker responde 410):** `/toolkit/{toolkit}`, `/toolkit/{toolkit}/tools`, `/toolkit/{toolkit}/tool/{tool}`, `/llm/{modelo}` e `/metrics/{integração}` (as 220 páginas de métricas por integração, 55 x 4, saíram no PR `fix/paginas-rasas-connect-2`), nos quatro idiomas, e `/connect/sitemap-toolkits.xml`.
- **Traduções rasas, também 410 (mesmo PR):** 142 páginas que antes ficavam no ar com `noindex`, porque nada garante que o Google aceita `noindex` como correção da ação manual e o 410 é fácil de conferir. São as 129 páginas de ação em inglês, espanhol e francês (43 por idioma, tudo abaixo de `/en/{posts,ads,metrics,llm}/`, `/es/...` e `/fr/...`), as 5 listas traduzidas (`/en/integrations`, `/es/integraciones`, `/fr/integrations`, `/es/toolkits`, `/fr/toolkits`) e os 8 hubs de área em espanhol e francês (`/es/posts`, `/es/ads`, `/es/metrics`, `/es/llm` e os quatro de `/fr`). Com ou sem barra final, `.html` ou `.txt`. Os padrões são ancorados: `/en/integrations-x` segue 404.
- A regra é `GONE` em `worker/index.js` e só vale para caminho que não existe mais em `out/`, por isso as páginas que ficaram (hubs `/metrics`, `/en/metrics` etc., `/en/toolkits`, páginas de ação em português) continuam com 200. A cópia antiga da documentação, `/documentacao`, saiu no mesmo PR e responde 301 (veja "Endereço e roteamento").
- **Guarda no build:** `npm run build` roda `next build` e depois `scripts/check-removed-pages.mjs`, que falha (exit 1) se `out/` tiver qualquer página dessas famílias em qualquer idioma: `toolkit/...`, `sitemap-toolkits.xml`, `llm/{modelo}`, `metrics/{integração}`, `documentacao`, as ações juntadas (`posts/linkedin-profile-post` e `posts/facebook-stories`), página de ação fora de `CAPABILITY_LOCALES`, hub de área ou de toolkits fora dos idiomas de `PAGES` e as listas traduzidas. Os slugs de modelo e de integração vêm de `LLM_MODELS` e `METRICS_INTEGRATIONS` (`lib/features/index.ts`), e os idiomas de `PAGES` e `CAPABILITY_LOCALES` (`lib/i18n.ts`), as mesmas listas do site. O deploy automático e o `npm run deploy` passam por ela. Não contornar: se ela falhar, a página voltou e sairia com 200.
- **`noindex`:** só as duas páginas de `/teste-gratuito` (o formulário antigo, em `app/(pt)/teste-gratuito/layout.tsx`) e a página 404. Nenhuma outra página fica no ar fora do índice.
- **O que segue no ar e indexado:** só página escrita para gente (home nos quatro idiomas, `/integracoes`, hubs de área e hub de toolkits em pt e en, ações em português, páginas `api-*`, alternativas, guias, preços, case e as páginas em inglês). O `/connect/sitemap.xml` lista todas elas, hoje 88 URLs.
- **JSON-LD:** um `ItemList` em página indexável só traz URL de página que existe e é indexável. Nos hubs de área em inglês, cujas ações só existem em português, os itens levam só o nome. O `ItemList` do hub de toolkits tem nome próprio (`toolkits.hub.listName`), sem a contagem do catálogo, porque lista só os toolkits sincronizados.
- **Regra:** não criar página por item de catálogo (toolkit, tool, modelo, métrica, integração) no reportei.com, nem tradução automática de página em série. Página nova precisa de texto próprio e entra no sitemap uma a uma. Quem quiser voltar com páginas por toolkit faz isso fora do reportei.com e depois de falar com o Renan.
- **Toolkits continuam no catálogo:** `lib/toolkits/catalog.json` e `public/logos/toolkits/` vêm das specs do Connect (`node scripts/sync-toolkits.mjs ../connect`) e alimentam o hub `/toolkits` e o catálogo de `/integracoes`, sem link para página de toolkit. O hub tem texto próprio antes da lista (`toolkits.hub` nas mensagens): os 3 passos da conexão à chamada, um exemplo de `POST /api/tools/{tool_slug}/execute` com os valores do exemplo do contrato, as 3 formas de conexão e o `allowed_tools`. Cada frase ali vem do `openapi.json` do Connect: conferir de novo quando o contrato mudar. Os cards mostram só nome e número de tools: as taglines de `lib/toolkits/copy/{slug}.json` seguiam um molde só e saíram da página. Os arquivos ficam; hoje só `scripts/check-toolkit-copy.mjs` e `toolkitCopy()` (sem uso no site) os leem.

## Funcionalidades (Posts, Ads, Metrics, LLM)

Uma página para cada coisa que dá para fazer com o Connect, só em português. Os hubs de área existem em português e inglês; as páginas de ação traduzidas e os hubs em espanhol e francês saíram do ar em 03/12/2026 (veja a seção acima), e os textos deles seguem em `lib/features/copy/*.json` e `lib/messages`.

| Página | Caminho |
|---|---|
| Visão geral da área | `/posts`, `/ads`, `/metrics`, `/llm` |
| Uma ação | `/{área}/{slug}` (ex.: `/posts/instagram-reels`, `/ads/boost-post`) |

- **Ações:** a lista fica em `lib/features/catalog.ts`, cada uma com as operações do Connect que ela usa. O texto, o exemplo de chamada e os campos ficam em `lib/features/copy/{slug}.json`. Ação sem arquivo de textos não ganha página.
- **Conferir contra o contrato:** `node scripts/check-feature-copy.mjs <connect>/resources/openapi.json` recusa operação, campo ou chave do exemplo que não existe no spec do Connect, texto faltando em algum idioma e travessão. Rodar sempre que mexer num texto ou quando o spec mudar.
- **Métricas por integração:** não têm página própria (saíram do ar, veja a seção acima). O hub `/metrics` lista pelo nome as integrações de `lib/features/metrics.json`; em português, as 17 cobertas por uma página `api-*` levam a ela (HubSpot e RD Station têm Marketing e CRM na mesma página) (pares em `PAGE_BY_METRICS_SLUG`, `lib/plataformas.ts`), e as outras ficam sem link. Esse arquivo é exportado do catálogo do Reportei (configs estáticas em `app/Reportei/V4/Configs`, traduzidas), na branch padrão dele (`v4/master`), com `scripts/export-metrics.php` pelo tinker no container e depois `node scripts/sync-features.mjs metrics <saída>`. As instruções estão no topo do script. Integração sem catálogo fixo de métricas (Google Sheets, Airtable) fica fora da lista.
- **Modelos de LLM:** `lib/features/llm-models.json` vem do `database/data/llm_models.php` do Connect, por `node scripts/sync-features.mjs llm ../connect`. Só entram os modelos `active`. Eles aparecem como lista no hub `/llm`, sem página própria.
- **Interface:** os rótulos ficam em `features` nos `lib/messages/*.ts`, as páginas em `components/feature-pages.tsx` e as rotas em `app/(pt)/{posts,ads,metrics,llm}` (hub e ações) e `app/(en)/en/{posts,ads,metrics,llm}/page.tsx` (só o hub).
- **Sitemap:** entram no `/connect/sitemap.xml` os hubs em português e inglês e as ações só em português.
- **Uma página por assunto, não por variação:** duas ações quase iguais viram uma página só. Publicar no LinkedIn é uma página para página de empresa e perfil pessoal (`linkedin-page-post`, conexões `linkedin` e `linkedin_personal`), e stories é uma página para Instagram e Facebook (`instagram-stories`). A URL que sai é tirada do catálogo e dos textos e ganha uma entrada em `MERGED` (`worker/index.js`) e na guarda do build. O título do card de caso de uso nomeia um cenário concreto ("Rede de lojas", "Agente que troca de modelo por tarefa"), não só "Agente de IA" ou "Agentes de IA". A página que junta duas variações diz na FAQ o que muda entre elas.
- **O que não vai para as páginas:** detalhe interno (tabelas, jobs, generator, nginx), rota `abilities:admin` (como a leitura de várias contas numa chamada de métricas e os eventos de webhook de post) e o que o Connect não faz (agendamento de post).

---

## Deploy

> **Para publicar, basta mergear o PR na `main`.** O deploy roda sozinho a partir daí: não rode `wrangler` nem `npm run deploy` para subir uma mudança.

O deploy sobe o conteúdo de `out/` para o Worker `lp-connect` via Wrangler. A configuração está em `wrangler.toml` (nome do Worker, conta e pasta de assets) e o comando em `package.json` (script `deploy`).

### Automático (padrão)

Todo merge na `main` dispara o workflow `.github/workflows/deploy.yml`, que roda `npm ci`, `npm run build` e `wrangler deploy`. Não é preciso fazer nada depois do merge: acompanhar em **Actions → Deploy** no GitHub. Para subir de novo sem merge novo, usar **Run workflow** na mesma tela.

O workflow usa o segredo `CLOUDFLARE_API_TOKEN` do repositório (token do Cloudflare com permissões *Workers Scripts: Edit* e *Account Settings: Read* na conta do `wrangler.toml`). A versão do Wrangler é a fixada no `package.json`.

O `.npmrc` liga `legacy-peer-deps`: o Next 14 declara peer `react@^18` e o projeto usa React 19. Sem ele o `npm ci` recusa a instalação.

### Manual (só se o workflow estiver fora do ar)

#### Pré-requisito (uma vez por máquina)

Wrangler autenticado com os escopos abaixo. Conferir com `npx wrangler whoami`; se faltar escopo ou não estiver logado, pedir ao usuário para rodar:

```bash
npx wrangler logout && npx wrangler login --scopes account:read user:read workers:write workers_scripts:write workers_routes:write pages:write offline_access
```

#### Procedimento

Sempre nesta ordem, sem pular etapas:

1. **Ir para a `main`:**
   ```bash
   git checkout main
   ```
2. **Garantir que não há nada modificado nem staged.** `git status --porcelain` deve retornar vazio. Se retornar algo, **parar** e avisar o usuário: não fazer stash, commit ou descarte por conta própria.
3. **Atualizar com o remoto:**
   ```bash
   git pull --ff-only
   ```
4. **Fazer o deploy:**
   ```bash
   npm run deploy
   ```
   O script roda `npm run build` (o `next build` e a guarda `scripts/check-removed-pages.mjs`) e depois `wrangler deploy`.
5. **Confirmar:** a saída do Wrangler deve terminar com `Deployed lp-connect` e a URL do Worker. Reportar ao usuário o resultado, incluindo a quantidade de arquivos enviados.

#### Se o build falhar

- Erro em rota de metadata (`robots.txt`, `sitemap.xml`) com `output: export`: o arquivo em `app/` precisa de `export const dynamic = "force-static"`.
- `check-removed-pages` falhou: uma página removida voltou para `out/`. Tirar a rota ou o slug que a gera; não publicar.
- Qualquer outro erro de build: reportar ao usuário, não publicar.

### O que NÃO fazer

- Não rodar `wrangler deploy` fora da `main` ou com working tree sujo.
- Não alterar `name` ou `account_id` no `wrangler.toml`: isso criaria um Worker novo em vez de atualizar o existente.
- Não usar `wrangler pages deploy`: o projeto é Worker, não Cloudflare Pages.
