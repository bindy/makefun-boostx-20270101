// Boost X entry program.
//
// The entry itself is four quote posts on X, listed in POSTS.json.
// The house reads that list from this repository and scores what the
// posts gain on X. This program's only job is to hand the same list
// over unchanged: it copies POSTS.json from the bot directory into
// the output directory, byte for byte, so two runs always agree.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const sourcePath = join(botDir, "POSTS.json");
const parsed = JSON.parse(readFileSync(sourcePath, "utf8"));
const posts: unknown = parsed.posts;

if (!Array.isArray(posts) || posts.length > 4) {
  throw new Error("POSTS.json must hold a posts array of at most 4 addresses");
}
for (const post of posts) {
  if (typeof post !== "string" || !post.startsWith("https://x.com/")) {
    throw new Error(`not an X post address: ${String(post)}`);
  }
}
if (new Set(posts).size !== posts.length) {
  throw new Error("POSTS.json lists the same post address twice");
}

mkdirSync(outDir, { recursive: true });
const targetPath = join(outDir, "POSTS.json");
copyFileSync(sourcePath, targetPath);
console.log(`copied ${posts.length} post address(es) to ${targetPath}`);
