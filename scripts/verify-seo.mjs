// Post-build check for prerendered marketing pages: each route must ship as
// real HTML with its own title, description, canonical, Open Graph tags and
// parseable JSON-LD, must be listed in the sitemap, and every image, video and
// poster it references must exist in the build.
//
//   npm run build && npm run verify:seo
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const ORIGIN = "https://www.usedayspring.app";
const DIST = new URL("../dist/", import.meta.url).pathname;

const routes = [
  {
    path: "/vs/day-one",
    title: "Dayspring vs. Day One: Which Journal Fits Your Faith?",
    types: ["SoftwareApplication", "FAQPage"],
    mustContain: ["Who should stay with Day One", "not end-to-end", "Made for Greatness Labs"],
  },
  {
    path: "/import/day-one",
    title: "Import Day One into Dayspring: Keep Your Original Dates",
    types: ["SoftwareApplication", "HowTo", "FAQPage"],
    mustContain: ["What transfers, and what doesn", "hello@usedayspring.app", "Made for Greatness Labs"],
  },
];

const decode = (s) =>
  s.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
const meta = (html, attr, key) =>
  html.match(new RegExp(`<meta[^>]*${attr}="${key}"[^>]*content="([^"]*)"`))?.[1];

const sitemap = readdirSync(DIST)
  .filter((f) => /^sitemap-\d+\.xml$/.test(f))
  .map((f) => readFileSync(join(DIST, f), "utf8"))
  .join("\n");

let failed = 0;
const check = (ok, label) => {
  console.log(`${ok ? "  ✓" : "  ✗"} ${label}`);
  if (!ok) failed++;
};

for (const route of routes) {
  const url = `${ORIGIN}${route.path}`;
  const html = readFileSync(join(DIST, route.path, "index.html"), "utf8");
  console.log(route.path);

  check(decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "") === route.title, "title");
  check((meta(html, "name", "description") ?? "").length > 50, "meta description");
  check(html.includes(`<link rel="canonical" href="${url}">`), `canonical ${url}`);
  check(meta(html, "property", "og:url") === url, "og:url");
  check(decode(meta(html, "property", "og:title") ?? "") === route.title, "og:title");
  check(!!meta(html, "property", "og:description"), "og:description");
  check(!!meta(html, "property", "og:image"), "og:image");

  const types = [];
  for (const [, body] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(body);
      for (const node of data["@graph"] ?? [data]) types.push(node["@type"]);
    } catch (err) {
      check(false, `JSON-LD parses (${err.message})`);
    }
  }
  for (const t of route.types) check(types.includes(t), `JSON-LD ${t}`);
  check(types.filter((t) => t === "SoftwareApplication").length === 1, "one SoftwareApplication");

  const text = decode(html.replace(/<[^>]+>/g, " "));
  for (const phrase of route.mustContain) check(text.includes(phrase), `copy: “${phrase}”`);
  check(sitemap.includes(`<loc>${url}/</loc>`) || sitemap.includes(`<loc>${url}</loc>`), "in sitemap");

  const media = [
    ...html.matchAll(/<(?:img|source|video)\b[^>]*?\s(?:src|poster)="(\/[^"]+)"/g),
    ...html.matchAll(/<video\b[^>]*?\sposter="(\/[^"]+)"/g),
  ].map((m) => m[1]);
  const missing = [...new Set(media)].filter((src) => !existsSync(join(DIST, src)));
  check(media.length > 0 && missing.length === 0, `media files exist (${new Set(media).size})${missing.length ? `: missing ${missing.join(", ")}` : ""}`);
  check(html.includes("<video"), "demo video");
  check(!/Screenshot coming/i.test(html), "no placeholder frames");
}

if (failed) {
  console.error(`\n${failed} check(s) failed`);
  process.exit(1);
}
console.log("\nAll SEO checks passed.");
