// Toddler's One-Line Negotiation — make.fun one-line contest entry.
// Writes the toddler's peas-for-a-story deal to /output/entry.txt (101 chars, gate max 120).
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Deal: three peas, one dinosaur book, and we never tell Daddy about the cookies. Shake. No take-backs.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
