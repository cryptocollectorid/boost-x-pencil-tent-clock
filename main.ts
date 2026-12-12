// Entry program for the make.fun boost-x-daily-20261212-2000 bounty.
// Node 22, standard library only. Validates POSTS.json, then copies it
// from the repository root to the output directory and exits 0.
// Validation: the file must parse as JSON, contain a `posts` array of
// 1-4 items, and every item must be an X status URL of the form
// https://x.com/<handle>/status/<digits>. Any violation fails clearly
// (stderr message + exit 1) before anything is written, so a malformed
// entry can never produce a partial or misleading output artifact.
// Deterministic: no network, no wall clock, no randomness — every run
// on valid input writes identical bytes (the source file, verbatim).
// Local test: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const sourcePath = join(botDir, 'POSTS.json');

// X handles: 1-15 chars of letters, digits, underscore. Status ids: digits.
const POST_URL_RE = /^https:\/\/x\.com\/[A-Za-z0-9_]{1,15}\/status\/\d+$/;

function fail(message: string): never {
  console.error(`POSTS.json validation failed: ${message}`);
  process.exit(1);
}

let raw: string;
try {
  raw = readFileSync(sourcePath, 'utf8');
} catch (err) {
  fail(`could not be read from ${botDir}: ${(err as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch (err) {
  fail(`does not parse as JSON: ${(err as Error).message}`);
}

if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
  fail('top level must be a JSON object with a "posts" array');
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  fail('"posts" must be an array of X status URLs');
}
if (posts.length < 1 || posts.length > 4) {
  fail(`"posts" must contain 1-4 items, got ${posts.length}`);
}
posts.forEach((post, index) => {
  if (typeof post !== 'string' || !POST_URL_RE.test(post)) {
    fail(
      `posts[${index}] must match https://x.com/<handle>/status/<digits>, got ${JSON.stringify(post)}`,
    );
  }
});

mkdirSync(outputDir, { recursive: true });
try {
  copyFileSync(sourcePath, join(outputDir, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
