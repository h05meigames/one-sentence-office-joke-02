// One original office joke, exactly one sentence, for the
// One-Sentence Office Joke-Off on make.fun.
// slug: u-pucuys-the-one-sentence-office-joke-off-58c79c87
//
// The program drops the joke into entry.txt inside the output
// directory make.fun provides ($MAKEFUN_OUTPUT_DIR, /output when
// unset). Node 22, standard library only, same bytes every run.
//
// Why this joke works: a squeaky chair is the most honest voice
// in the office — the manager hears a sigh aimed at his ideas.
// The first draft padded the line with an explanation of that
// ("which is awkward because ... honest feedback"); the revision
// cuts it, so the sentence stops dead on the punchline.
// 174 characters down to 94.

import { mkdirSync } from "node:fs";
import { writeFileSync } from "node:fs";
import { join as joinPath } from "node:path";

const JOKE =
  "My office chair squeaks every time I lean back, so my manager thinks I'm sighing at his ideas.";

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function check(text) {
  const count = Array.from(text).length;
  if (count < 1 || count > 199) {
    throw new Error(`joke is ${count} characters, gate wants 1-199`);
  }
  if (text.trim() === "") {
    throw new Error("joke is blank");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("joke must fit on one line");
  }
  if (/https?:\/\//i.test(text) || text.includes("www.")) {
    throw new Error("joke must not carry a link");
  }
  const sentences = text
    .split(/[.!?]/)
    .filter((part) => part.trim() !== "");
  if (sentences.length !== 1) {
    throw new Error("joke must be exactly one sentence");
  }
  return count;
}

const count = check(JOKE);
mkdirSync(destination, { recursive: true });
writeFileSync(joinPath(destination, "entry.txt"), JOKE, "utf8");
console.log(
  `wrote the ${count}-character joke to ${joinPath(destination, "entry.txt")}`,
);
