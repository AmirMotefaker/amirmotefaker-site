import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { resolve, extname } from "node:path";

/**
 * Auth readiness gate (post-Clerk era).
 *
 * Clerk authentication was intentionally removed from the site
 * (see commit b23b4c5). The site is fully public — no sign-in, no accounts.
 * This gate now asserts the Clerk-free state stays clean:
 *   1. No @clerk packages in package.json
 *   2. No Clerk imports anywhere under app/, components/, lib/
 *   3. No placeholder/example publishable keys in source
 *   4. The legacy Supabase auth files remain removed
 */

const root = process.cwd();
const assert = (condition, message) => {
  if (!condition) throw new Error(message);
};

// 1. No Clerk packages
const pkg = JSON.parse(readFileSync(resolve(root, "package.json"), "utf8"));
const deps = { ...pkg.dependencies, ...pkg.devDependencies };
const clerkPackages = Object.keys(deps).filter((d) => d.toLowerCase().includes("clerk"));
assert(clerkPackages.length === 0, `Clerk packages still declared: ${clerkPackages.join(", ")}`);

// 2/3. Scan source for Clerk imports or placeholder keys
const scanDirs = ["app", "components", "lib"];
const codeExts = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".css"]);
const offenders = [];
const walk = (dir) => {
  for (const entry of readdirSync(resolve(root, dir))) {
    const full = resolve(root, dir, entry);
    if (statSync(full).isDirectory()) {
      walk(`${dir}/${entry}`);
    } else if (codeExts.has(extname(entry))) {
      const text = readFileSync(full, "utf8");
      if (/from\s+["']@clerk/.test(text) || /example\.clerk\.accounts\.dev/.test(text)) {
        offenders.push(dir + "/" + entry);
      }
    }
  }
};
for (const dir of scanDirs) walk(dir);
assert(
  offenders.length === 0,
  `Clerk imports or placeholder keys found in: ${offenders.join(", ")}`
);

// 4. Legacy Supabase auth files stay removed
const removedLegacyFiles = [
  "app/api/auth/request-code/route.ts",
  "app/api/auth/verify-code/route.ts",
  "app/api/auth/signout/route.ts",
  "components/auth/EmailOtpAuth.tsx",
  "lib/auth/supabase-rest.ts",
];
for (const file of removedLegacyFiles) {
  assert(!existsSync(resolve(root, file)), `Legacy Supabase auth file still exists: ${file}`);
}

console.log("auth-readiness: PASS — site is Clerk-free and fully public.");
