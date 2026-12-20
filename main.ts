// Boost make.fun's newest posts on X: entry program.
// Reads POSTS.json (1-4 X post URLs) and writes /output/posts.json.
// Node stdlib only, no network, deterministic.
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";

const data = JSON.parse(readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"));
const posts: string[] = data.posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error("POSTS.json must list 1 to 4 posts");
}
const seen = new Set<string>();
for (const p of posts) {
  if (!/^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/.test(p)) {
    throw new Error(`bad post url: ${p}`);
  }
  if (seen.has(p)) {
    throw new Error(`duplicate post url: ${p}`);
  }
  seen.add(p);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/posts.json", JSON.stringify({ posts }, null, 2) + "\n");
console.log(posts.join("\n"));
