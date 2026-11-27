/**
 * decode-cache-names.mjs
 *
 * Converts percent-encoded file names inside `.open-next/cache/` back to raw
 * Unicode. This is the counterpart of the *encoded* prerender-manifest keys
 * produced by generateStaticParams (encodeURIComponent):
 *
 *  - Next.js matches the incoming (percent-encoded) request path against the
 *    encoded manifest keys.                       -> keys must be ENCODED
 *  - After the match, Next normalizes the route and OpenNext asks the
 *    incremental cache with the RAW (decoded) route. -> cache lookups are RAW
 *  - Workers static assets decode the request URL before matching keys.
 *                                                 -> file names must be RAW
 *
 * Without this step every Persian / emoji news article 404s because the
 * raw cache key never matches the percent-encoded asset file name.
 *
 * Usage: node scripts/decode-cache-names.mjs
 */
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const targets = [
  path.join(root, ".open-next", "cache"),
];

const containsPercentEscape = (name) => /%[0-9A-Fa-f]{2}/.test(name);
const decodeName = (name) => {
  try {
    return decodeURIComponent(name);
  } catch {
    return name;
  }
};

let renamed = 0;
let skipped = 0;

function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
      continue;
    }
    if (!containsPercentEscape(entry.name)) {
      skipped += 1;
      continue;
    }
    const decoded = decodeName(entry.name);
    if (decoded === entry.name) {
      skipped += 1;
      continue;
    }
    fs.renameSync(full, path.join(dir, decoded));
    renamed += 1;
  }
}

for (const target of targets) walk(target);
console.log(
  `[decode-cache-names] decoded ${renamed} file name(s), ${skipped} left untouched`,
);
