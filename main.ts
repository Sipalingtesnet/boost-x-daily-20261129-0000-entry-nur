// NUR's make.fun boost-posts entry, written from scratch.
//
// The entry is the quotes on X themselves. This program does exactly one job:
// hand the repository's POSTS.json to the grader's output directory. It uses only
// Node's standard library, makes no network requests, and never inspects the list —
// the house reads the posts and their engagement from X on its own.
//
// The two environment variables are plain path settings:
// MAKEFUN_BOT_DIR is where POSTS.json lives, MAKEFUN_OUTPUT_DIR is where it goes.
// Locally: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDirectory = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(botDirectory, 'POSTS.json');
const destination = join(outputDirectory, 'POSTS.json');

// Create the destination folder if needed; the copy overwrites any earlier output.
mkdirSync(outputDirectory, { recursive: true });

try {
  copyFileSync(source, destination);
} catch (failure) {
  // A missing source is the only realistic failure here. Print a short reason
  // and exit non-zero so a broken run can never look like a success.
  const reason = failure instanceof Error ? failure.message : String(failure);
  console.error(`could not copy POSTS.json from ${botDirectory}: ${reason}`);
  process.exit(1);
}
