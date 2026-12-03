// The LP lives at reportei.com/connect. Cloudflare routes reportei.com/connect* and reportei.com/connect/*
// to this Worker (set once in the dashboard/API, not in wrangler.toml, so the deploy token needs no zone access),
// and lp.connect.reportei.com stays attached as its old address, now a permanent redirect.
const BASE = "/connect"
const PUBLIC_ORIGIN = "https://reportei.com"
const OLD_HOST = "lp.connect.reportei.com"
// `wrangler dev` serves over http and rewrites https redirects back to http, so local hosts skip the https step.
const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1"])
// Pages of integrations that left the catalog, each sent to the page that replaces it, in the same language.
const RETIRED_PAGES = new Map([["/metrics/google-analytics", "/metrics/google-analytics-4"]])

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

    const [, lang = "", page] = url.pathname.slice(BASE.length).match(/^(\/(?:en|es|fr))?(\/.*?)\/?$/) ?? []
    const successor = RETIRED_PAGES.get(page)
    if (successor) {
      return Response.redirect(`${url.origin}${BASE}${lang}${successor}${url.search}`, 301)
    }

    const assetUrl = new URL(url)
    assetUrl.pathname = url.pathname.slice(BASE.length) || "/"
    const response = await env.ASSETS.fetch(new Request(assetUrl, request))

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
