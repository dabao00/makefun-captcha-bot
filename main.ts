import { mkdirSync, writeFileSync } from "node:fs";

// Final line: the CAPTCHA speaks to the human in its own voice — fake
// polite, faintly smug, holding all the time in the world while the human
// has a meeting in ten minutes. The sting is aimed at the human's real
// life, so it lands on the first read. 28 words, 129 chars, limit 200.
// Intent: the CAPTCHA itself talks — smug and unhurried — so the joke
// is the power flip: the gatekeeper has all day, the human is late.
const ENTRY =
  "Tick the box to prove you're not a robot. Take your time — I have all day. You, on the other hand, have a meeting in ten minutes.";

const CHAR_LIMIT = 200;
const entryLen = [...ENTRY].length;
if (
  ENTRY.trim().length === 0 ||
  entryLen > CHAR_LIMIT ||
  ENTRY.includes("\n") ||
  ENTRY.includes("\t") ||
  ENTRY !== ENTRY.trim()
) {
  console.error(
    `Invalid entry: ${entryLen} chars (limit ${CHAR_LIMIT}), must be a non-blank single line within the limit.`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
