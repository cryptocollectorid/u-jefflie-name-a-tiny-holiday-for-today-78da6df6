// Name a Tiny Holiday for Today — a single-line entry, written to disk.
//
// The whole program does one small thing carefully: it checks that the
// holiday line obeys the contest rules (one line, at most 140 characters,
// non-empty), writes it to the expected output location, then reads the
// file back and confirms what landed on disk matches what was intended.
// Anything surprising is reported on stderr and exits non-zero, so a
// broken run can never masquerade as a successful one.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_CHARS = 140;

// The entry itself: an invented holiday with a name worth remembering,
// plus a celebration anyone can actually do before the day is over.
const LINE =
  "Mismatched Sock Amnesty Day: forgive your loneliest sock, wear the odd pair proudly today, and declare the missing one officially free.";

function fail(message: string): never {
  console.error(`[tiny-holiday] error: ${message}`);
  process.exit(1);
}

function checkLine(line: string): void {
  if (typeof line !== "string" || line.trim().length === 0) {
    fail("the entry line is empty");
  }
  if (line.includes("\n") || line.includes("\r")) {
    fail("the entry must be exactly one line, with no line breaks");
  }
  if (line !== line.trim()) {
    fail("the entry must not carry leading or trailing whitespace");
  }
  const count = [...line].length;
  if (count > MAX_CHARS) {
    fail(`the entry is ${count} characters, over the ${MAX_CHARS} cap`);
  }
  if (!line.includes(":")) {
    fail("the entry should name the holiday, then say how to celebrate it");
  }
  // Tabs and other control characters would render unpredictably wherever
  // the line is judged, so refuse them rather than shipping a mangled entry.
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    fail("the entry contains a tab or control character");
  }
  // A holiday nobody can celebrate today misses the brief: the part after
  // the colon has to be a real instruction, not a stub.
  const celebration = line.slice(line.indexOf(":") + 1).trim();
  if (celebration.split(/\s+/).length < 5) {
    fail("the celebration after the colon is too short to act on");
  }
}

async function tryWrite(path: string, contents: string): Promise<boolean> {
  try {
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, contents, "utf8");
    return true;
  } catch {
    return false;
  }
}

async function main(): Promise<void> {
  checkLine(LINE);
  const contents = `${LINE}\n`;
  const here = dirname(fileURLToPath(import.meta.url));
  const primary = "/output/entry.txt";
  const fallback = join(here, "output", "entry.txt");

  let written = primary;
  if (!(await tryWrite(primary, contents))) {
    console.error("[tiny-holiday] /output is not writable; using ./output");
    written = fallback;
    if (!(await tryWrite(fallback, contents))) {
      fail(`could not write to ${primary} or ${fallback}`);
    }
  }

  // Read the file back: trust the disk, not our own intentions.
  const onDisk = await readFile(written, "utf8").catch(() =>
    fail(`wrote ${written} but could not read it back`),
  );
  if (onDisk !== contents) {
    fail(`read-back mismatch in ${written}: ${JSON.stringify(onDisk)}`);
  }
  const lines = onDisk.replace(/\n$/, "").split("\n");
  if (lines.length !== 1 || [...lines[0]].length > MAX_CHARS) {
    fail("the file on disk is not a single line within the cap");
  }

  console.error(
    `[tiny-holiday] wrote ${[...LINE].length}/${MAX_CHARS} chars to ${written}`,
  );
  console.error(`[tiny-holiday] entry: ${LINE}`);
}

await main();
