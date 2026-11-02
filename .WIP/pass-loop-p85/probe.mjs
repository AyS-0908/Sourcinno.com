// Pass 85 plan probe: which hosts would the new --tiers sources pick up in today's tree?
import { readdirSync, readFileSync } from "node:fs"; import { join, relative } from "node:path";
const ROOT = process.cwd(); const SKIP = new Set([".git", "node_modules", ".github", "tools", ".WIP", "blog", "articles"]);
const walk = (d, o = []) => { for (const e of readdirSync(d, { withFileTypes: true })) { if (e.isDirectory()) { if (!SKIP.has(e.name)) walk(join(d, e.name), o); } else o.push(join(d, e.name)); } return o; };
const all = walk(ROOT).map((f) => relative(ROOT, f).split("\\").join("/"));
const live = (h) => h.replace(/<!--[\s\S]*?-->/g, "");
const out = []; const H = /https?:\/\/([a-z0-9.-]+)/gi;
for (const rel of all.filter((f) => f.endsWith(".html") && !f.startsWith("assets/data/"))) {
  const h = live(readFileSync(rel, "utf8"));
  for (const m of h.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) { if (/ld\+json/i.test(m[1])) continue; for (const x of m[2].matchAll(H)) out.push(["inline-script-raw", rel, x[1]]); }
  for (const m of h.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) for (const x of m[1].matchAll(H)) out.push(["style-raw", rel, x[1]]);
  for (const m of h.matchAll(/\sstyle="([^"]*)"/gi)) for (const x of m[1].matchAll(H)) out.push(["styleattr-raw", rel, x[1]]);
  for (const m of h.matchAll(/\bsrcset="([^"]*)"/gi)) for (const x of m[1].matchAll(H)) out.push(["srcset", rel, x[1]]);
  for (const m of h.matchAll(/<(video|audio|track|embed|object|form)\b[^>]*>/gi)) out.push(["tag:" + m[1], rel, m[0].slice(0, 100)]);
  for (const x of h.matchAll(/xmlns(?::\w+)?="https?:\/\/([^"/]+)/g)) out.push(["xmlns", rel, x[1]]);
}
for (const rel of all.filter((f) => /^assets\/css\/[^/]+\.css$/.test(f))) { const c = readFileSync(rel, "utf8"); for (const x of c.matchAll(H)) out.push(["css-raw", rel, x[1]]); for (const x of c.matchAll(/@import|url\(/g)) out.push(["css-form", rel, x[0]]); }
const agg = new Map(); for (const [k, , v] of out) { const key = k + " | " + v; agg.set(key, (agg.get(key) || 0) + 1); }
for (const [k, n] of [...agg].sort()) console.log(n + "\t" + k);
console.log("css files:", all.filter((f) => /^assets\/css\/[^/]+\.css$/.test(f)).join(", "));
