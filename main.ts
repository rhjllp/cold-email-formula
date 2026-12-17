// Cold Email Formula — make.fun entry
// A reusable formula lives or dies on its placeholders: every bracket
// must force one specific, checkable detail about the prospect, so the
// rep cannot send it blank. Subject lines stay short and curiosity-led,
// the opener proves homework in one sentence, and the ask is a single
// low-friction yes/no instead of a calendar ambush.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

const lines = [
  "COLD EMAIL FORMULA (fill every [bracket]; never send one empty)",
  "Subject, pick one: [FirstName], quick idea for [Company] / Saw [specific trigger] at [Company] / [Outcome] without [pain they hate]",
  "Hi [FirstName] — noticed [one true, recent detail: launch, hire, post, review]. Teams like [Company] usually lose [time/money] to [specific problem] right after that.",
  "We help [similar companies] get [measurable outcome] by [one plain mechanism], e.g. [named result with a number].",
  "Worth a 15-minute look at how it would work for [Company] this [month/quarter]? Reply yes and I will send two times — or just say 'send info' and I will keep it to one page.",
  "— [Name], [Role], [Company]. P.S. Not relevant? Reply 'no' and I will close the loop, no hard feelings.",
  "Follow-up (day 3, same thread): [FirstName], floating this up — send the one-pager, or is [problem] already handled at [Company]?",
];
const entry = lines.join("\n");

// Revision note: the P.S. opt-out stays — a graceful exit earns more
// replies than a third bump, and it keeps the formula sendable anywhere.

// Gate: UTF-8 text of 1 to 1000 characters.
if (entry.length < 1 || entry.length > 1000) {
  throw new Error("Entry must be within 1-1000 chars, got " + entry.length);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, { mode: 0o644 });
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) throw new Error("Verification failed: /output/entry.txt mismatch.");
console.log("OK: entry written (" + entry.length + " chars).");
