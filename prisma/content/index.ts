import { grade8A } from "./grade8-a";
import { grade8B } from "./grade8-b";
import { grade9A } from "./grade9-a";
import { grade9B } from "./grade9-b";
import type { ContentTest } from "./types";

/** 8–9-sinflar uchun tayyor testlar (manba: o'quv dasturi va o'quv qo'llanma) */
export const CONTENT_TESTS: ContentTest[] = [
  ...grade8A,
  ...grade8B,
  ...grade9A,
  ...grade9B,
];
