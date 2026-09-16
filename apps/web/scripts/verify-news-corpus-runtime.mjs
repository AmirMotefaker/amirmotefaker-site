import fs from "node:fs";
import path from "node:path";

const candidates = [
  path.join(process.cwd(), "content", "legacy", "wordpress", "post-index.json"),
  path.join(process.cwd(), "apps", "web", "content", "legacy", "wordpress", "post-index.json"),
];

const corpus = candidates.find((candidate) => fs.existsSync(candidate));

if (!corpus) {
  console.error("News corpus runtime verification FAILED: post-index.json not found.");
  process.exit(1);
}

const posts = JSON.parse(fs.readFileSync(corpus, "utf8"));

if (!Array.isArray(posts) || posts.length === 0) {
  console.error("News corpus runtime verification FAILED: corpus is empty or invalid.");
  process.exit(1);
}

if (posts.length < 895) {
  console.error(`News corpus runtime verification FAILED: expected >= 895 posts, found ${posts.length}.`);
  process.exit(1);
}

console.log(`News corpus runtime verification PASS — ${posts.length} posts — ${corpus}`);