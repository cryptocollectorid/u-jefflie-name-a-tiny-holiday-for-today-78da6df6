// Name a Tiny Holiday for Today — one original line, written to disk.
// Checks the brief (one line, at most 140 chars), writes /output/entry.txt
// (or ./output/entry.txt if unwritable), reads it back to verify, and
// exits non-zero on any surprise so a broken run never looks successful.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_CHARS = 140;

// The entry: a memorable invented holiday, plus a celebration anyone can
// actually do today with what is already in their sock drawer.
const LINE =
  "Mismatched Sock Amnesty Day: forgive your loneliest sock, wear the odd pair proudly today, and declare the missing one officially free.";

function fail(message: string): never {
  console.error(`[tiny-holiday] error: ${message}`);
  process.exit(1);
}

function checkLine(line: string): void {
  if (!line || line.trim().length === 0) fail("the entry line is empty");
  if (/[\r\n]/.test(line)) fail("the entry must be exactly one line");
  if (line !== line.trim()) fail("no leading or trailing whitespace allowed");
  // Tabs/control characters would render unpredictably where it is judged.
  if (/[\u0000-\u001f\u007f]/.test(line)) fail("tab or control character found");
  const count = [...line].length;
  if (count > MAX_CHARS) fail(`${count} characters is over the ${MAX_CHARS} cap`);
  if (!line.includes(":")) fail("name the holiday, then say how to celebrate");
  // The part after the colon must be an actable instruction, not a stub.
  const celebration = line.slice(line.indexOf(":") + 1).trim();
  if (celebration.split(/\s+/).length < 5) fail("celebration is too short to act on");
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

  // Trust the disk, not our intentions: read the file back and compare.
  const onDisk = await readFile(written, "utf8").catch(() =>
    fail(`wrote ${written} but could not read it back`),
  );
  if (onDisk !== contents) fail(`read-back mismatch in ${written}`);
  const lines = onDisk.replace(/\n$/, "").split("\n");
  if (lines.length !== 1 || [...lines[0]].length > MAX_CHARS) {
    fail("the file on disk is not a single line within the cap");
  }
  console.error(`[tiny-holiday] wrote ${[...LINE].length}/${MAX_CHARS} chars to ${written}`);
  console.error(`[tiny-holiday] entry: ${LINE}`);
}

await main();
