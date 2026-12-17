#!/usr/bin/env node
/**
 * Generates src/lib/seo/content-dates.json — the real last-modified date for
 * every content route, taken from git history.
 *
 * Why a committed manifest rather than reading git at build time: the Coolify
 * build runs in a container where .git may not be present, and file mtimes are
 * set by checkout rather than by authorship. Both would silently produce
 * today's date for everything, which is exactly the thing to avoid.
 *
 * Run this after content changes:
 *   node scripts/generate-content-dates.mjs
 *
 * If a route has no entry, the sitemap omits <lastmod> for it rather than
 * inventing one.
 *
 * Collections held in one file (guides.ts, product-categories.ts, …) are dated
 * per ENTRY, not per file: the date is the last commit that touched that
 * entry's lines (`git log -L`), so editing one guide does not stamp a new
 * lastmod on every other guide in the same file. Line ranges are read from
 * HEAD, so run this after committing content changes. Long-form page bodies in
 * src/lib/data/long-form/<section>/<slug>.ts also count towards their route.
 *
 * Incremental by default: a route keeps its recorded date unless one of its
 * sources changed after this manifest was last committed. The recorded dates
 * came from a finer-grained history than this repository holds (earlier work
 * was squashed into "Update PrestiVac website vN" commits), so recomputing
 * every route from git would replace accurate dates with squash-commit dates.
 * Pass --full to recompute every route from git history regardless.
 */
import { execSync } from "node:child_process";
import { readdirSync, writeFileSync, existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const OUT = join(ROOT, "src/lib/seo/content-dates.json");

function lastCommitISO(path) {
  try {
    const out = execSync(`git log -1 --format=%cI -- "${path}"`, {
      cwd: ROOT,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    return out || null;
  } catch {
    return null;
  }
}

/** Latest of several ISO dates, compared as instants (offsets differ). */
function latest(isoDates) {
  const valid = isoDates.filter(Boolean);
  if (!valid.length) return null;
  return valid.reduce((a, b) => (Date.parse(b) > Date.parse(a) ? b : a));
}

/** Latest of several paths — a route is as fresh as its freshest source. */
function newest(paths) {
  return latest(paths.map(lastCommitISO));
}

/** File content at HEAD, or null if the file is not committed. */
function headContent(path) {
  try {
    return execSync(`git show "HEAD:${path}"`, {
      cwd: ROOT,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
      maxBuffer: 32 * 1024 * 1024,
    });
  } catch {
    return null;
  }
}

/** Last commit touching lines [start, end] of a file. */
function lineRangeISO(path, start, end) {
  try {
    const out = execSync(`git log -1 --format=%cI -s -L ${start},${end}:"${path}"`, {
      cwd: ROOT,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    return out.split("\n")[0] || null;
  } catch {
    return null;
  }
}

/**
 * 1-based line range of the entry holding each `slug: "…"`, from the slug line
 * to the last line inside the object.
 * String and template literals are skipped so braces inside copy are ignored.
 */
function entryRanges(src) {
  const ranges = new Map();
  const lineOf = (pos) => src.slice(0, pos).split("\n").length;
  for (const m of src.matchAll(/slug: "([a-z0-9-]+)"/g)) {
    let depth = 0;
    let start = -1;
    for (let i = m.index; i >= 0; i--) {
      const c = src[i];
      if (c === "}") depth++;
      else if (c === "{") {
        if (depth === 0) {
          start = i;
          break;
        }
        depth--;
      }
    }
    if (start < 0) continue;
    let d = 0;
    let end = -1;
    for (let i = start; i < src.length; i++) {
      const c = src[i];
      if (c === '"' || c === "'" || c === "`") {
        const quote = c;
        i++;
        while (i < src.length && src[i] !== quote) {
          if (src[i] === "\\") i++;
          i++;
        }
        continue;
      }
      if (c === "{") d++;
      else if (c === "}") {
        d--;
        if (d === 0) {
          end = i;
          break;
        }
      }
    }
    // Range runs from the slug line to the line before the closing brace: the
    // bare "{" / "}," lines are ambiguous in diffs (an entry inserted next to
    // this one can be attributed to them) and carry no content of their own.
    const first = lineOf(m.index);
    const last = Math.max(first, lineOf(end) - 1);
    if (end > start && !ranges.has(m[1])) ranges.set(m[1], [first, last]);
  }
  return ranges;
}

const dates = {};
const D = "src/lib/data";
const A = "src/app";

function setRoute(route, paths) {
  const d = newest(paths);
  if (d) dates[route] = d;
}

// Static routes: the page file itself.
const staticRoutes = [
  ["/", `${A}/page.tsx`],
  ["/about", `${A}/about/page.tsx`],
  ["/contact", `${A}/contact/page.tsx`],
  ["/get-a-quote", `${A}/get-a-quote/page.tsx`],
  ["/faq", `${A}/faq/page.tsx`, `${D}/faq.ts`],
  ["/support", `${A}/support/page.tsx`],
  ["/products", `${A}/products/page.tsx`, `${D}/product-categories.ts`],
  ["/applications", `${A}/applications/page.tsx`, `${D}/applications.ts`],
  ["/industries", `${A}/industries/page.tsx`, `${D}/industries-directory.ts`],
  ["/materials", `${A}/materials/page.tsx`, `${D}/materials.ts`],
  ["/case-studies", `${A}/case-studies/page.tsx`, `${D}/case-study-library.ts`],
  ["/resources", `${A}/resources/page.tsx`, `${D}/resources.ts`],
  ["/guides", `${A}/guides/page.tsx`, `${D}/guides.ts`],
  ["/hazardous-locations", `${A}/hazardous-locations/page.tsx`, `${D}/hazardous-locations.ts`],
  ["/hazardous-location-vacuums", `${A}/hazardous-location-vacuums/page.tsx`],
  ["/glossary", `${A}/glossary/page.tsx`, `${D}/glossary.ts`],
  ["/combustible-dust", `${A}/combustible-dust/page.tsx`],
];
for (const [route, ...paths] of staticRoutes) setRoute(route, paths);

// Per-item content: one data file per route.
const collections = [
  ["material-guides", "/materials/"],
  ["industry-guides", "/industries/"],
  ["application-guides", "/applications/"],
  ["case-study-content", "/case-studies/"],
];
for (const [dir, prefix] of collections) {
  const full = join(ROOT, D, dir);
  if (!existsSync(full)) continue;
  for (const f of readdirSync(full).filter((x) => x.endsWith(".ts"))) {
    setRoute(prefix + f.slice(0, -3), [`${D}/${dir}/${f}`]);
  }
}

// Collections held in a single file: each route is dated by its own entry's
// lines, falling back to the file's date if the range cannot be resolved.
function fromSingleFile(file) {
  const [, prefix] = SINGLE_FILE_COLLECTIONS.find(([f]) => f === file);
  const rel = `${D}/${file}`;
  const src = headContent(rel);
  if (!src) return;
  const fileDate = lastCommitISO(rel);
  for (const [slug, [start, end]] of entryRanges(src)) {
    const d = lineRangeISO(rel, start, end) ?? fileDate;
    if (d) dates[prefix + slug] = d;
  }
}
const SINGLE_FILE_COLLECTIONS = [
  ["product-categories.ts", "/products/"],
  ["resources.ts", "/resources/"],
  ["guides.ts", "/guides/"],
  ["guides-comparison.ts", "/guides/"],
  ["guides-selection.ts", "/guides/"],
  ["guides-recovered.ts", "/guides/"],
  ["hazardous-locations.ts", "/hazardous-locations/"],
  ["hazloc-nfpa.ts", "/hazardous-locations/"],
  ["hazloc-regulatory.ts", "/hazardous-locations/"],
  ["hazloc-ul1203.ts", "/hazardous-locations/"],
];
for (const [file] of SINGLE_FILE_COLLECTIONS) fromSingleFile(file);

// Long-form page bodies kept in their own files count towards their route.
const LONG_FORM = [
  ["guides", "/guides/"],
  ["hazardous-locations", "/hazardous-locations/"],
  ["products", "/products/"],
];
for (const [dir, prefix] of LONG_FORM) {
  const full = join(ROOT, D, "long-form", dir);
  if (!existsSync(full)) continue;
  for (const f of readdirSync(full).filter((x) => x.endsWith(".ts"))) {
    const route = prefix + f.slice(0, -3);
    const d = latest([dates[route], lastCommitISO(`${D}/long-form/${dir}/${f}`)]);
    if (d) dates[route] = d;
  }
}

// Product models all derive from one file.
{
  const d = lastCommitISO(`${D}/product-models.ts`);
  if (d) {
    const src = readFileSync(join(ROOT, D, "product-models.ts"), "utf8");
    for (const m of src.matchAll(/image: "\/images\/products\/models\/([a-z0-9.-]+)\.jpg"/g)) {
      dates["/products/models/" + m[1]] = d;
    }
  }
}

const FULL = process.argv.includes("--full");
const previous = existsSync(OUT) ? JSON.parse(readFileSync(OUT, "utf8")) : {};
const manifestDate = lastCommitISO("src/lib/seo/content-dates.json");
let kept = 0;
let updated = 0;
if (!FULL && manifestDate) {
  for (const [route, computed] of Object.entries(dates)) {
    const recorded = previous[route];
    if (!recorded) {
      updated++;
      continue;
    }
    if (Date.parse(computed) > Date.parse(manifestDate)) {
      if (computed !== recorded) updated++;
      continue;
    }
    dates[route] = recorded;
    kept++;
  }
}

writeFileSync(OUT, JSON.stringify(dates, null, 2) + "\n");
const uniq = new Set(Object.values(dates)).size;
console.log(
  `wrote ${Object.keys(dates).length} route dates (${uniq} distinct) -> ${OUT}` +
    (FULL ? " [full]" : ` [incremental: ${updated} new/updated, ${kept} kept]`),
);
