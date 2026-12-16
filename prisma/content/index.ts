import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parseBlocks } from "./parse";
import type { ContentTest } from "./types";

const DIR = join(__dirname, "blocks");

/** 8–9-sinf 1-chorak bloklari (manba: o'quv dasturi va o'quv qo'llanma), ikki tilda */
export const CONTENT_TESTS: ContentTest[] = readdirSync(DIR)
  .filter((f) => f.endsWith(".txt"))
  .sort()
  .flatMap((f) => parseBlocks(readFileSync(join(DIR, f), "utf8"), f));
