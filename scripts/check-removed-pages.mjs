// Runs after `next build` (npm run build): fails when out/ holds a page of a family removed after Google's manual
// action for thin content (03/12/2026). Those addresses answer 410 or 301 in worker/index.js only while the file is
// missing from out/, so a page that comes back would be served again with 200. See "Sem páginas geradas em série"
// in AGENTS.md before changing this list.
//   node scripts/check-removed-pages.mjs [out dir]
import fs from "node:fs"
import path from "node:path"
import { createRequire } from "node:module"
import ts from "typescript"

const require = createRequire(import.meta.url)
const cache = new Map()
function loadTs(file) {
  file = path.resolve(file)
  if (cache.has(file)) return cache.get(file)
  const output = ts.transpileModule(fs.readFileSync(file, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
  }).outputText
  const module = { exports: {} }
  const localRequire = (name) => {
    if (name.startsWith("@/")) return loadTs(`${name.slice(2)}.ts`)
    if (name.startsWith("./")) return loadTs(path.join(path.dirname(file), `${name}.ts`))
    return require(name)
  }
  new Function("require", "module", "exports", output)(localRequire, module, module.exports)
  cache.set(file, module.exports)
  return module.exports
}

const outDir = process.argv[2] ?? "out"
if (!fs.existsSync(outDir)) {
  console.error(`check-removed-pages: ${outDir}/ does not exist. Run next build first.`)
  process.exit(1)
}

// The same lists the site is built from, so a new model or integration is covered without editing this script.
const { LLM_MODELS, METRICS_INTEGRATIONS, FEATURE_AREAS } = loadTs("lib/features/index.ts")
// The languages each page exists in (PAGES and CAPABILITY_LOCALES): a hub or an action page in any other language is
// a removed thin translation. A page brought back on purpose is added there first, and this check follows.
const { PAGES, CAPABILITY_LOCALES } = loadTs("lib/i18n.ts")
const OTHER_LOCALES = ["en", "es", "fr"]
const without = (locales) => OTHER_LOCALES.filter((locale) => !locales.includes(locale))
const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
const alternatives = (slugs) => slugs.map(escape).join("|")
const LANG = "(?:(?:en|es|fr)/)?"
// A page is out/{path}.html, its RSC payload out/{path}.txt, and its children live under out/{path}/.
const PAGE = "(?:\\.html$|\\.txt$|/)"

const FAMILIES = [
  { name: "toolkit and tool pages (/toolkit/...)", pattern: new RegExp(`^${LANG}toolkit${PAGE}`) },
  { name: "toolkit sitemap", pattern: /^sitemap-toolkits\.xml$/ },
  { name: "LLM model pages (/llm/{model})", pattern: new RegExp(`^${LANG}llm/(?:${alternatives(LLM_MODELS.map((model) => model.urlSlug))})${PAGE}`) },
  {
    name: "metrics pages of one integration (/metrics/{integration})",
    pattern: new RegExp(`^${LANG}metrics/(?:${alternatives(METRICS_INTEGRATIONS.map((integration) => integration.urlSlug))})${PAGE}`),
  },
  { name: "old docs copy (/documentacao)", pattern: new RegExp(`^${LANG}documentacao${PAGE}`) },
  // Merged into /posts/linkedin-page-post and /posts/instagram-stories: MERGED in worker/index.js redirects them.
  { name: "merged action pages", pattern: new RegExp(`^${LANG}posts/(?:linkedin-profile-post|facebook-stories)${PAGE}`) },
  // The thin translations taken offline on 03/12/2026, first kept online with noindex.
  {
    name: "action pages outside their languages (/{lang}/{area}/{slug})",
    pattern: new RegExp(`^(?:${without(CAPABILITY_LOCALES).join("|")})/(?:${FEATURE_AREAS.join("|")})/`),
  },
  ...FEATURE_AREAS.filter((area) => without(Object.keys(PAGES[area])).length).map((area) => ({
    name: `${area} hub outside its languages`,
    pattern: new RegExp(`^(?:${without(Object.keys(PAGES[area])).join("|")})/${area}${PAGE}`),
  })),
  {
    name: "translated integration lists and toolkits hubs",
    pattern: new RegExp(
      `^(?:en/integrations|es/integraciones|fr/integrations|(?:${without(Object.keys(PAGES.toolkits)).join("|")})/toolkits)${PAGE}`,
    ),
  },
]

function walk(dir, found = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full, found)
    else found.push(path.relative(outDir, full).split(path.sep).join("/"))
  }
  return found
}

const files = walk(outDir)
const problems = FAMILIES.map((family) => ({ ...family, files: files.filter((file) => family.pattern.test(file)) })).filter(
  (family) => family.files.length,
)

if (problems.length) {
  console.error(`check-removed-pages: ${outDir}/ has pages that were removed on purpose and must stay out of the site.`)
  for (const family of problems) {
    console.error(`\n  ${family.name}: ${family.files.length} file(s)`)
    for (const file of family.files.slice(0, 10)) console.error(`    ${outDir}/${file}`)
    if (family.files.length > 10) console.error(`    ... and ${family.files.length - 10} more`)
  }
  console.error(`\nRemove the route or the slugs that generate them. Do not publish this build.`)
  process.exit(1)
}

console.log(`check-removed-pages: ok, ${files.length} files in ${outDir}/ and none from a removed family.`)
