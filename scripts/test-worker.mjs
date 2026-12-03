// Runs worker/index.js on the real Workers runtime (workerd, through Miniflare) with Cloudflare's own static-assets
// worker in front of out/, configured like wrangler.toml (run_worker_first, not_found_handling "404-page"), and
// checks status, Location, X-Robots-Tag and the robots meta of every kind of address the Worker handles.
//
//   npm run build && npm run test:worker
//
// It exists because the Worker decides what answers 410, 301 and noindex, and a mistake there only shows up in
// production. Nothing is deployed and no request leaves the machine. What it does not cover: the routes of the
// reportei.com zone and Cloudflare APO, which serves cached HTML until the URL is purged (see AGENTS.md).
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs"
import os from "node:os"
import path from "node:path"
import { fileURLToPath } from "node:url"
// miniflare is pinned in devDependencies to the exact version wrangler depends on: bump the two together.
import { Miniflare, convertV4MiniflareOptions } from "miniflare"

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const out = path.join(repo, "out")
if (!existsSync(path.join(out, "index.html"))) {
  console.error("out/ not found: run `npm run build` first.")
  process.exit(1)
}

// The robots meta and the redirects are read from out/. A build older than the source would test pages that are
// not the ones a deploy publishes, so it is refused.
function newest(target) {
  if (!existsSync(target)) return 0
  const stat = statSync(target)
  if (!stat.isDirectory()) return stat.mtimeMs
  return Math.max(0, ...readdirSync(target).map((name) => newest(path.join(target, name))))
}
const built = statSync(path.join(out, "index.html")).mtimeMs
const stale = ["app", "components", "lib", "public", "next.config.mjs"].filter((name) => newest(path.join(repo, name)) > built)
if (stale.length) {
  console.error(`out/ is older than ${stale.join(", ")}: run \`npm run build\` again before this test.`)
  process.exit(1)
}

const compatibilityDate = /^compatibility_date\s*=\s*"([^"]+)"/m.exec(readFileSync(path.join(repo, "wrangler.toml"), "utf8"))?.[1]
if (!compatibilityDate) {
  console.error("compatibility_date not found in wrangler.toml.")
  process.exit(1)
}

function runtime(directory) {
  return new Miniflare(
    convertV4MiniflareOptions({
      workers: [
        {
          name: "lp-connect",
          compatibilityDate,
          modules: true,
          scriptPath: path.join(repo, "worker/index.js"),
          assets: {
            directory,
            binding: "ASSETS",
            run_worker_first: true,
            routerConfig: { invoke_user_worker_ahead_of_assets: true, has_user_worker: true },
            assetConfig: { not_found_handling: "404-page" },
          },
        },
      ],
    }),
  )
}

const R = "https://reportei.com"
const OLD = "https://lp.connect.reportei.com"
const DOCS = "https://developers.reportei.com/connect"
const X = "noindex" // expected in the X-Robots-Tag header
// [method, url, status, Location or null, X-Robots-Tag or null, what it is, robots meta: "noindex" | "index" | undefined]
const cases = [
  // Pages, slashes, .html and methods
  ["GET", `${R}/connect`, 200, null, null, "home", "index"],
  ["GET", `${R}/connect?utm_source=x`, 200, null, null, "home with query"],
  ["GET", `${R}/connect/`, 301, `${R}/connect`, null, "home with slash"],
  ["GET", `http://reportei.com/connect/precos`, 301, `${R}/connect/precos`, null, "http to https"],
  ["GET", `${R}/connect/precos`, 200, null, null, "page", "index"],
  ["GET", `${R}/connect/precos/`, 301, "/connect/precos", null, "slash, GET"],
  ["HEAD", `${R}/connect/precos/`, 301, "/connect/precos", null, "slash, HEAD"],
  ["POST", `${R}/connect/precos/`, 405, null, null, "slash, POST: the asset layer refuses the method"],
  ["POST", `${R}/connect/precos`, 405, null, null, "POST on a page"],
  ["GET", `${R}/connect/precos.html`, 301, "/connect/precos", null, ".html"],
  ["GET", `${R}/connect/precos/?a=1`, 301, "/connect/precos?a=1", null, "slash keeps the query"],
  ["GET", `${R}/connect/index.html`, 301, "/connect", null, "index.html"],
  ["GET", `${R}/connect/en`, 200, null, null, "en home", "index"],
  ["GET", `${R}/connect/en/`, 301, "/connect/en", null, "en home with slash"],
  ["GET", `${R}/connect/api-instagram`, 200, null, null, "api page", "index"],
  ["GET", `${R}/connect/api-kiwify`, 200, null, null, "api page", "index"],
  ["GET", `${R}/connect/en/pricing`, 200, null, null, "en pricing", "index"],
  ["GET", `${R}/connect/naoexiste`, 404, null, null, "unknown page", "noindex"],
  ["GET", `${R}/connect/Metrics/Meta-Ads`, 404, null, null, "uppercase path is not a removed page"],
  ["GET", `${R}/connect/_next/static/nope.js`, 404, null, null, "missing static file"],
  ["GET", `${R}/connect/og.png`, 200, null, null, "image"],
  ["GET", `${R}/connect/sitemap.xml`, 200, null, null, "sitemap"],
  ["GET", `${R}/connect/robots.txt`, 404, null, null, "no robots.txt in out/"],
  ["GET", `${R}/connect/llms.txt`, 404, null, null, "no llms.txt in out/, and no RSC header on it"],

  // Hubs: kept, and which language is indexed
  ["GET", `${R}/connect/metrics`, 200, null, null, "metrics hub", "index"],
  ["GET", `${R}/connect/metrics/`, 301, "/connect/metrics", null, "hub with slash is a redirect, not a 410"],
  ["GET", `${R}/connect/metrics.html`, 301, "/connect/metrics", null, "hub with .html"],
  ["GET", `${R}/connect/llm`, 200, null, null, "llm hub", "index"],
  ["GET", `${R}/connect/llm/`, 301, "/connect/llm", null, "llm hub with slash"],
  ["GET", `${R}/connect/en/metrics`, 200, null, null, "en hub", "index"],
  ["GET", `${R}/connect/en/metrics/`, 301, "/connect/en/metrics", null, "en hub with slash"],
  ["GET", `${R}/connect/en/posts`, 200, null, null, "en hub", "index"],
  ["GET", `${R}/connect/en/ads`, 200, null, null, "en hub", "index"],
  ["GET", `${R}/connect/en/llm`, 200, null, null, "en hub", "index"],
  ["GET", `${R}/connect/en/llm/`, 301, "/connect/en/llm", null, "en hub with slash is a redirect, not a 410"],
  ["GET", `${R}/connect/en/posts/`, 301, "/connect/en/posts", null, "en hub with slash is a redirect, not a 410"],
  ["GET", `${R}/connect/en/ads/`, 301, "/connect/en/ads", null, "en hub with slash is a redirect, not a 410"],
  ["GET", `${R}/connect/en/posts.html`, 301, "/connect/en/posts", null, "en hub with .html"],
  ["GET", `${R}/connect/en/posts.txt`, 200, null, X, "RSC payload of an en hub"],
  ["GET", `${R}/connect/toolkits`, 200, null, null, "toolkits hub", "index"],
  ["GET", `${R}/connect/en/toolkits`, 200, null, null, "en toolkits hub", "index"],
  ["GET", `${R}/connect/en/toolkits/`, 301, "/connect/en/toolkits", null, "en toolkits hub with slash"],
  ["GET", `${R}/connect/integracoes`, 200, null, null, "pt list", "index"],
  ["GET", `${R}/connect/es`, 200, null, null, "es home", "index"],
  ["GET", `${R}/connect/fr`, 200, null, null, "fr home", "index"],
  ["GET", `${R}/connect/fr/`, 301, "/connect/fr", null, "fr home with slash"],

  // Capability pages: Portuguese only
  ["GET", `${R}/connect/metrics/compare-periods`, 200, null, null, "metrics action", "index"],
  ["GET", `${R}/connect/llm/streaming`, 200, null, null, "llm action", "index"],
  ["GET", `${R}/connect/posts/instagram-reels`, 200, null, null, "posts action", "index"],
  ["GET", `${R}/connect/ads/boost-post`, 200, null, null, "ads action", "index"],

  // Thin translations taken offline (03/12/2026): 410
  // A. Action pages in en, es and fr
  ["GET", `${R}/connect/en/metrics/charts`, 410, null, X, "action, en"],
  ["GET", `${R}/connect/en/posts/instagram-reels`, 410, null, X, "action, en"],
  ["GET", `${R}/connect/es/ads/boost-post`, 410, null, X, "action, es"],
  ["GET", `${R}/connect/fr/llm/streaming`, 410, null, X, "action, fr"],
  ["GET", `${R}/connect/en/posts/instagram-reels/`, 410, null, X, "action, en, slash"],
  ["GET", `${R}/connect/es/posts/instagram-reels.html`, 410, null, X, "action, es, .html"],
  ["GET", `${R}/connect/fr/ads/create-ad.txt`, 410, null, X, "action, fr, RSC payload"],
  ["GET", `${R}/connect/en/ads/boost-post?utm_source=g`, 410, null, X, "action, en, query"],
  ["HEAD", `${R}/connect/en/ads/boost-post`, 410, null, X, "action, en, HEAD"],
  ["GET", `${R}/connect/en/posts/qualquer-coisa`, 410, null, X, "any path under an en area"],
  // B. Translated lists
  ["GET", `${R}/connect/en/integrations`, 410, null, X, "list, en"],
  ["GET", `${R}/connect/es/integraciones`, 410, null, X, "list, es"],
  ["GET", `${R}/connect/fr/integrations`, 410, null, X, "list, fr"],
  ["GET", `${R}/connect/es/toolkits`, 410, null, X, "toolkits hub, es"],
  ["GET", `${R}/connect/fr/toolkits`, 410, null, X, "toolkits hub, fr"],
  ["GET", `${R}/connect/en/integrations/`, 410, null, X, "list, en, slash"],
  ["GET", `${R}/connect/es/integraciones.html`, 410, null, X, "list, es, .html"],
  ["GET", `${R}/connect/fr/integrations.txt`, 410, null, X, "list, fr, RSC payload"],
  ["GET", `${R}/connect/es/toolkits/`, 410, null, X, "toolkits hub, es, slash"],
  ["GET", `${R}/connect/fr/toolkits.txt`, 410, null, X, "toolkits hub, fr, RSC payload"],
  ["GET", `${R}/connect/en/integrations.html`, 410, null, X, "list, en, .html"],
  ["GET", `${R}/connect/es/toolkits.html`, 410, null, X, "toolkits hub, es, .html"],
  ["GET", `${R}/connect/en/integrations-qualquer-coisa`, 404, null, null, "a similar path is not removed"],
  ["GET", `${R}/connect/es/toolkits-x`, 404, null, null, "a similar path is not removed"],
  ["GET", `${R}/connect/en/integrations/x`, 404, null, null, "nothing under a list was a page"],
  // C. Area hubs in es and fr
  ["GET", `${R}/connect/es/posts`, 410, null, X, "hub, es"],
  ["GET", `${R}/connect/fr/ads`, 410, null, X, "hub, fr"],
  ["GET", `${R}/connect/es/metrics`, 410, null, X, "hub, es"],
  ["GET", `${R}/connect/fr/llm`, 410, null, X, "hub, fr"],
  ["GET", `${R}/connect/es/posts/`, 410, null, X, "hub, es, slash"],
  ["GET", `${R}/connect/fr/metrics.html`, 410, null, X, "hub, fr, .html"],
  ["GET", `${R}/connect/es/llm.txt`, 410, null, X, "hub, es, RSC payload"],
  ["GET", `${R}/connect/es/postsx`, 404, null, null, "a similar path is not removed"],

  // Removed families: 410
  ["GET", `${R}/connect/metrics/meta-ads`, 410, null, X, "metrics per integration, pt"],
  ["GET", `${R}/connect/en/metrics/meta-ads`, 410, null, X, "metrics per integration, en"],
  ["GET", `${R}/connect/es/metrics/facebook`, 410, null, X, "metrics per integration, es"],
  ["GET", `${R}/connect/fr/metrics/google-ads`, 410, null, X, "metrics per integration, fr"],
  ["GET", `${R}/connect/metrics/meta-ads/`, 410, null, X, "removed page with slash"],
  ["GET", `${R}/connect/metrics/meta-ads.html`, 410, null, X, "removed page with .html"],
  ["GET", `${R}/connect/metrics/meta-ads.txt`, 410, null, X, "removed page, RSC payload"],
  ["GET", `${R}/connect/metrics/meta-ads?utm_source=g`, 410, null, X, "removed page with query"],
  ["HEAD", `${R}/connect/metrics/meta-ads`, 410, null, X, "removed page, HEAD"],
  ["GET", `${R}/connect/toolkit/slack`, 410, null, X, "toolkit"],
  ["GET", `${R}/connect/toolkit/`, 410, null, X, "toolkit root with slash"],
  ["GET", `${R}/connect/toolkit`, 404, null, null, "toolkit without slash was never a page"],
  ["GET", `${R}/connect/en/toolkit/slack/tools`, 410, null, X, "toolkit tools"],
  ["GET", `${R}/connect/toolkit/slack/tool/send-message`, 410, null, X, "tool"],
  ["GET", `${R}/connect/llm/claude-opus-5-5`, 410, null, X, "llm model"],
  ["GET", `${R}/connect/sitemap-toolkits.xml`, 410, null, X, "toolkit sitemap"],

  // Moved: the old copy of the documentation
  ["GET", `${R}/connect/documentacao`, 301, DOCS, null, "docs"],
  ["GET", `${R}/connect/documentacao/`, 301, DOCS, null, "docs, slash"],
  ["GET", `${R}/connect/documentacao.html`, 301, DOCS, null, "docs, .html"],
  ["GET", `${R}/connect/documentacao.txt`, 301, DOCS, null, "docs, .txt"],
  ["GET", `${R}/connect/documentacao?utm_source=x`, 301, DOCS, null, "docs, query dropped"],
  ["GET", `http://reportei.com/connect/documentacao`, 301, DOCS, null, "docs, http, one hop"],
  ["GET", `${OLD}/documentacao`, 301, DOCS, null, "docs, old host, one hop"],
  ["GET", `http://lp.connect.reportei.com/documentacao/`, 301, DOCS, null, "docs, old host over http"],
  ["GET", `${R}/connect/documentacao-nova`, 404, null, null, "a similar path is not moved"],

  // Merged pages: a 301 in Portuguese only. In en, es and fr the target is offline too, so a 410 in one step.
  ["GET", `${R}/connect/posts/facebook-stories`, 301, `${R}/connect/posts/instagram-stories`, null, "merged, pt"],
  ["HEAD", `${R}/connect/posts/facebook-stories`, 301, `${R}/connect/posts/instagram-stories`, null, "merged, HEAD"],
  ["GET", `${R}/connect/posts/facebook-stories/`, 301, `${R}/connect/posts/instagram-stories`, null, "merged, pt, slash"],
  ["GET", `${R}/connect/posts/facebook-stories.html`, 301, `${R}/connect/posts/instagram-stories`, null, "merged, pt, .html"],
  ["GET", `${R}/connect/posts/facebook-stories.txt`, 301, `${R}/connect/posts/instagram-stories`, null, "merged, .txt"],
  ["GET", `${R}/connect/posts/linkedin-profile-post?a=1`, 301, `${R}/connect/posts/linkedin-page-post?a=1`, null, "merged, query kept"],
  ["GET", `${R}/connect/en/posts/facebook-stories`, 410, null, X, "merged, en: 410, no 301 to a 410"],
  ["GET", `${R}/connect/es/posts/facebook-stories/`, 410, null, X, "merged, es, slash"],
  ["GET", `${R}/connect/fr/posts/facebook-stories.html`, 410, null, X, "merged, fr, .html"],
  ["GET", `${R}/connect/en/posts/linkedin-profile-post`, 410, null, X, "merged, en"],
  ["GET", `${R}/connect/es/posts/linkedin-profile-post.txt`, 410, null, X, "merged, es, RSC payload"],
  ["GET", `${R}/connect/posts/instagram-stories`, 200, null, null, "merge target", "index"],
  ["GET", `${R}/connect/posts/linkedin-page-post`, 200, null, null, "merge target", "index"],
  ["GET", `${R}/connect/fr/posts/linkedin-page-post`, 410, null, X, "merge target, fr: offline"],

  // RSC payloads (.txt) carry X-Robots-Tag: noindex
  ["GET", `${R}/connect/index.txt`, 200, null, X, "RSC payload of the home"],
  ["GET", `${R}/connect/posts.txt`, 200, null, X, "RSC payload of a hub"],
  ["GET", `${R}/connect/metrics.txt`, 200, null, X, "RSC payload of a hub"],
  ["GET", `${R}/connect/metrics/compare-periods.txt`, 200, null, X, "RSC payload of a kept page"],
  ["GET", `${R}/connect/naoexiste.txt`, 404, null, X, "unknown .txt"],

  // Old host
  ["GET", `${OLD}/`, 301, `${R}/connect`, null, "old host, home"],
  ["GET", `${OLD}/integracoes?utm_source=x`, 301, `${R}/connect/integracoes?utm_source=x`, null, "old host, page"],
  ["GET", `${OLD}/posts/facebook-stories`, 301, `${R}/connect/posts/facebook-stories`, null, "old host, merged page (second hop above)"],
  ["GET", `${OLD}/metrics/meta-ads`, 301, `${R}/connect/metrics/meta-ads`, null, "old host, removed page (then 410)"],
  ["GET", `${OLD}/toolkit/slack`, 301, `${R}/connect/toolkit/slack`, null, "old host, toolkit (then 410)"],
  ["GET", `${OLD}/en/posts/instagram-reels`, 301, `${R}/connect/en/posts/instagram-reels`, null, "old host, en action (then 410 above)"],
  ["GET", `${OLD}/es/integraciones`, 301, `${R}/connect/es/integraciones`, null, "old host, es list (then 410 above)"],
  ["GET", `${OLD}/fr/toolkits`, 301, `${R}/connect/fr/toolkits`, null, "old host, fr toolkits hub (then 410)"],
  ["GET", `${OLD}/es/posts?utm_source=x`, 301, `${R}/connect/es/posts?utm_source=x`, null, "old host, es hub (then 410)"],
  ["GET", `${OLD}/en/posts/facebook-stories`, 301, `${R}/connect/en/posts/facebook-stories`, null, "old host, en merged page (then 410)"],
  ["GET", `${OLD}/en/toolkits`, 301, `${R}/connect/en/toolkits`, null, "old host, en toolkits hub (then 200)"],
]

// Addresses of the old host, followed to the end: [url, final status, final url]. Each hop is a request to the Worker.
const chains = [
  [`${OLD}/en/posts/instagram-reels`, 410, `${R}/connect/en/posts/instagram-reels`],
  [`${OLD}/es/ads/boost-post/`, 410, `${R}/connect/es/ads/boost-post/`],
  [`${OLD}/fr/llm/streaming.txt`, 410, `${R}/connect/fr/llm/streaming.txt`],
  [`${OLD}/en/integrations`, 410, `${R}/connect/en/integrations`],
  [`${OLD}/es/integraciones`, 410, `${R}/connect/es/integraciones`],
  [`${OLD}/fr/integrations`, 410, `${R}/connect/fr/integrations`],
  [`${OLD}/es/toolkits`, 410, `${R}/connect/es/toolkits`],
  [`${OLD}/fr/posts`, 410, `${R}/connect/fr/posts`],
  [`${OLD}/es/metrics.html`, 410, `${R}/connect/es/metrics.html`],
  [`${OLD}/en/posts/facebook-stories`, 410, `${R}/connect/en/posts/facebook-stories`],
  [`${OLD}/posts/facebook-stories`, 200, `${R}/connect/posts/instagram-stories`],
  [`${OLD}/en/toolkits`, 200, `${R}/connect/en/toolkits`],
  [`${OLD}/en/posts`, 200, `${R}/connect/en/posts`],
  [`${OLD}/es`, 200, `${R}/connect/es`],
]

// The site has no folder with its own index.html, so out/ never makes the asset layer add a slash. These cases run
// on a tiny site that has one: that redirect must keep the 307 (see the comment in worker/index.js).
const folderCases = [
  ["GET", `${R}/connect/pasta`, 307, "/connect/pasta/", null, "folder with index.html: the added slash stays temporary"],
  ["HEAD", `${R}/connect/pasta`, 307, "/connect/pasta/", null, "folder with index.html, HEAD"],
  ["GET", `${R}/connect/pasta?a=1`, 307, "/connect/pasta/?a=1", null, "added slash keeps the query"],
  ["GET", `${R}/connect/pasta/`, 200, null, null, "folder page"],
  ["GET", `${R}/connect/pagina/`, 301, "/connect/pagina", null, "dropped slash on the same site is permanent"],
]

let failed = 0
async function run(mf, list) {
  for (const [method, url, status, location, xrobots, note, meta] of list) {
    let got
    try {
      const res = await mf.dispatchFetch(url, { method, redirect: "manual" })
      const body = method === "HEAD" ? "" : await res.text()
      const robots = /<meta[^>]+name=["']robots["'][^>]*content=["']([^"']+)/.exec(body)
      got = {
        status: res.status,
        location: res.headers.get("location"),
        xrobots: res.headers.get("x-robots-tag") || "",
        meta: robots ? robots[1] : "",
      }
    } catch (err) {
      got = { error: String(err) }
    }
    const ok =
      !got.error &&
      got.status === status &&
      got.location === location &&
      got.xrobots.includes("noindex") === (xrobots === X) &&
      (meta === undefined || got.meta.includes("noindex") === (meta === "noindex"))
    if (!ok) failed++
    const seen = got.error ?? [got.status, got.location, got.xrobots && `X-Robots-Tag: ${got.xrobots}`, got.meta && `meta: ${got.meta}`].filter(Boolean).join(" | ")
    console.log(`${ok ? "ok  " : "FAIL"} ${method} ${url} -> ${seen}  (${note})`)
  }
}

async function follow(mf, list) {
  for (const [start, status, end] of list) {
    let url = start
    const hops = []
    let res
    try {
      for (let i = 0; i < 5; i++) {
        res = await mf.dispatchFetch(url, { redirect: "manual" })
        hops.push(res.status)
        await res.arrayBuffer()
        const location = res.headers.get("location")
        if (res.status < 300 || res.status >= 400 || !location) break
        url = new URL(location, url).toString()
      }
    } catch (err) {
      res = null
      hops.push(String(err))
    }
    const ok = res && res.status === status && url === end
    if (!ok) failed++
    console.log(`${ok ? "ok  " : "FAIL"} GET ${start} -> ${hops.join(" -> ")} at ${url}  (old host, followed)`)
  }
}

const site = runtime(out)
await run(site, cases)
await follow(site, chains)
await site.dispose()

const folderSite = mkdtempSync(path.join(os.tmpdir(), "lp-connect-test-"))
try {
  mkdirSync(path.join(folderSite, "pasta"))
  for (const file of ["index.html", "404.html", "pagina.html", "pasta/index.html"]) {
    writeFileSync(path.join(folderSite, file), `<!doctype html><title>${file}</title>`)
  }
  const folders = runtime(folderSite)
  await run(folders, folderCases)
  await folders.dispose()
} finally {
  rmSync(folderSite, { recursive: true, force: true })
}

const total = cases.length + chains.length + folderCases.length
console.log(`\n${total - failed}/${total} as expected`)
process.exit(failed ? 1 : 0)
