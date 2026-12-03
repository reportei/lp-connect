// The LP lives at reportei.com/connect. Cloudflare routes reportei.com/connect* and reportei.com/connect/*
// to this Worker (set once in the dashboard/API, not in wrangler.toml, so the deploy token needs no zone access),
// and lp.connect.reportei.com stays attached as its old address, now a permanent redirect.
const BASE = "/connect"
const PUBLIC_ORIGIN = "https://reportei.com"
const OLD_HOST = "lp.connect.reportei.com"
// `wrangler dev` serves over http and rewrites https redirects back to http, so local hosts skip the https step.
const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1"])
// Pages removed on purpose after Google's manual action for thin content on reportei.com (03/12/2026): the toolkit,
// tool and LLM model pages, in every language, and their sitemap. They answer 410 Gone, which drops them from the
// index faster than a 404. Only a path that no longer exists in out/ gets the 410, so the LLM capability pages under
// /llm/ keep working.
const GONE = /^\/(?:(?:en|es|fr)\/)?(?:toolkit\/|llm\/)|^\/sitemap-toolkits\.xml$/

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    const local = LOCAL_HOSTS.has(url.hostname)

    if (url.hostname === OLD_HOST) {
      const path = url.pathname === "/" ? "" : url.pathname
      return Response.redirect(`${PUBLIC_ORIGIN}${BASE}${path}${url.search}`, 301)
    }

    if (url.protocol === "http:" && !local) {
      url.protocol = "https:"
      return Response.redirect(url.toString(), 301)
    }

    // "/connect/" serves the same page as "/connect": keep a single address for the home.
    if (url.pathname === `${BASE}/`) {
      return Response.redirect(`${url.origin}${BASE}${url.search}`, 301)
    }

    if (url.pathname !== BASE && !url.pathname.startsWith(`${BASE}/`)) {
      // The route is reportei.com/connect* (an exact /connect pattern misses /connect?utm=...), so it also
      // catches paths like /connections. Those belong to WordPress: send them to the origin untouched.
      return local ? Response.redirect(`${url.origin}${BASE}`, 302) : fetch(request)
    }

    const assetUrl = new URL(url)
    assetUrl.pathname = url.pathname.slice(BASE.length) || "/"
    const response = await env.ASSETS.fetch(new Request(assetUrl, request))
    if (response.status === 404 && GONE.test(assetUrl.pathname)) return gone()

    // The asset handler redirects /page.html and trailing slashes using paths without the prefix.
    const location = response.headers.get("Location")
    if (location && response.status >= 300 && response.status < 400) {
      const target = new URL(location, assetUrl)
      if (target.host === url.host && !target.pathname.startsWith(BASE)) {
        target.pathname = `${BASE}${target.pathname === "/" ? "" : target.pathname}`
        const headers = new Headers(response.headers)
        headers.set("Location", target.pathname + target.search)
        return new Response(null, { status: response.status, headers })
      }
    }
    return withCacheHeaders(response, assetUrl.pathname)
  },
}

// reportei.com runs Cloudflare APO for WordPress. APO caches any HTML on the zone for up to 30 days, the pages of
// this Worker included, ignores Cache-Control and is only purged by the WordPress plugin: after a deploy, visitors
// kept getting the previous HTML until a hard reload, which sends the no-cache that APO does honor.
// `cf-edge-cache: no-cache` is APO's documented opt-out for the non-WordPress parts of a site.
function withCacheHeaders(response, pathname) {
  const html = (response.headers.get("Content-Type") || "").includes("text/html")
  // Next puts a content hash in every file name under /_next/static, so those never change in place.
  const hashed = response.status === 200 && pathname.startsWith("/_next/static/")
  if (!html && !hashed) return response

  const headers = new Headers(response.headers)
  if (html) headers.set("cf-edge-cache", "no-cache")
  if (hashed) headers.set("Cache-Control", "public, max-age=31536000, immutable")
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers })
}

function gone() {
  const body = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>Página removida | Reportei Connect</title></head><body><p>Esta página foi removida. Veja os <a href="${BASE}/toolkits">toolkits</a> ou a <a href="${BASE}">página do Reportei Connect</a>.</p></body></html>`
  return new Response(body, {
    status: 410,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex",
      "Cache-Control": "no-store",
      "cf-edge-cache": "no-cache",
    },
  })
}
