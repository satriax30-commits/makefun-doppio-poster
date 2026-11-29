// Doppio poster entrypoint.
//
// The whole job is one file move: take the finished POST.json that
// already lives at the root of this bot directory and place a copy
// of it in the output directory for the grader to pick up.
//
// Inside the grading container the locations are fixed (/bot and
// /output). When running anywhere else, the two environment
// variables below let the caller point at different folders.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botFolder = process.env.MAKEFUN_BOT_DIR || "/bot";
const outputFolder = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const postSource = join(botFolder, "POST.json");
const postDestination = join(outputFolder, "POST.json");

try {
  // Validate the payload before copying it out: a malformed POST.json
  // must fail loudly here instead of shipping a broken file to the
  // grader, which would then reject the entry for a reason that looks
  // like a bot bug rather than a data bug.
  const raw = readFileSync(postSource, "utf8");
  try {
    JSON.parse(raw);
  } catch (parseFailure) {
    const detail =
      parseFailure instanceof Error ? parseFailure.message : String(parseFailure);
    throw new Error(`POST.json in ${botFolder} is not valid JSON: ${detail}`);
  }
  // Make sure the destination folder exists before copying into it.
  mkdirSync(outputFolder, { recursive: true });
  copyFileSync(postSource, postDestination);
} catch (failure) {
  const detail = failure instanceof Error ? failure.message : String(failure);
  console.error(`Could not copy POST.json out of ${botFolder}: ${detail}`);
  process.exit(1);
}
