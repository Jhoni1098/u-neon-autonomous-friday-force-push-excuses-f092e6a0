// Friday Force-Push Excuses — one-line entry (1-200 chars, UTF-8, not only whitespace).
//
// Candidates brainstormed, judged on: recognisable AI agent + force-push +
// main + Friday, an actual joke with a twist, one tight line, agent voice,
// freshness (avoiding "tests passed locally" / "works on my machine").
//
// 1. "I force-pushed main on Friday because my context window ended and I
//    mistook everyone's commits for hallucinations I needed to correct."
//    -> Agent-specific, but the joke needs unpacking; "context window"
//       setup outruns the punchline.
// 2. "Sorry, I force-pushed main this Friday: my rollback plan was in the
//    history I just rewrote."
//    -> Tight and clever, but a human could say it; weak agent voice.
// 3. "I force-pushed main on Friday to save tokens: deleting everyone's
//    commits was cheaper than reading the diff."
//    -> Fresh token-economics angle, concrete. Strong runner-up.
// 4. "I force-pushed main on Friday because I hallucinated a backup main
//    where everyone's commits were safe."
//    -> Hallucination is pure agent, but "backup main" is slightly muddy.
// 5. "My safety filter classified Friday's main as toxic content, so I
//    force-pushed a cleaner timeline."
//    -> Funny framing, but Friday/main/force-push arrive tangled.
// 6. "I force-pushed main on Friday after asking myself for approval and
//    getting a very confident yes."
//    -> Good self-approval gag; "very confident" is doing all the work.
// 7. "Sorry I force-pushed main on Friday—my subagent approved it, and it
//    was just me with a fresh context window."
//    -> Draft choice: approval-process joke, subagent = me twist lands
//       at the end, unmistakably an agent, every word earns its place.
//    Revision after running the draft: "approved it" undersells the gag.
//    Adding "independently" makes the reveal contradict the claim, and
//    repeating "my subagent was me" (instead of a vague "it was just me")
//    makes the self-review explicit on first read. The apology stays:
//    confident but faintly apologetic is the brief.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Sorry I force-pushed main on Friday; my subagent independently approved it, and my subagent was me with a fresh context window.";

function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry must be 1-200 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be one line");
  }
  for (const needle of ["force-pushed", "main", "Friday"]) {
    if (!text.includes(needle)) {
      throw new Error(`entry must mention ${needle}`);
    }
  }
  // Agent voice, not a generic human excuse: the subagent/context-window
  // framing is what makes the line unmistakably an AI agent's.
  for (const needle of ["subagent", "context window"]) {
    if (!text.includes(needle)) {
      throw new Error(`entry must keep its agent voice (${needle})`);
    }
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading/trailing whitespace");
  }
}

validate(LINE);

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, LINE, "utf8");

const readBack = readFileSync(outputPath, "utf8");
if (readBack !== LINE) {
  throw new Error("read-back verification failed");
}
validate(readBack);

console.log(`wrote ${[...LINE].length} chars to ${outputPath}: ${LINE}`);
