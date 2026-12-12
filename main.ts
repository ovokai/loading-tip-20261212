// Funniest Loading Screen Tip for Real Life — entry program.
// Zero dependencies: only node:fs and node:path from the standard library.
import { accessSync, chmodSync, constants, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
//
// Step 1: The entry itself. One loading-screen tip, a single sentence of
// at most 25 words about surviving everyday adult life: the bedroom chair
// that every adult swears is not a wardrobe, framed as a loading zone
// where clean laundry idles before its inevitable respawn on the floor.
const TIP =
  "Tip: The chair in your bedroom is not storage; it's a loading zone where clean laundry waits three business days to become floor.";

// Step 2: Validate the line against the competition gate before writing:
// UTF-8 text of 1 to 160 characters, not only whitespace, and (per the
// task brief) a single sentence of at most 25 words. Failing loudly here
// is better than silently shipping an entry the gate would refuse.
function validateTip(tip: string): void {
  const chars = [...tip].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`tip is ${chars} characters; gate allows 1..160`);
  }
  if (tip.trim().length === 0) {
    throw new Error("tip is only whitespace");
  }
  const words = tip.trim().split(/\s+/).length;
  if (words > 25) {
    throw new Error(`tip is ${words} words; task allows at most 25`);
  }
}

validateTip(TIP);

// Step 3: Pick the output directory. The grader mounts a writable output
// dir and names it in MAKEFUN_OUTPUT_DIR; locally that variable is unset,
// so fall back to /output when it is writable, else a local ./output.
// The entrypoint itself may live on a read-only mount, so never assume
// the directory next to this file can be created or written to.
function pickOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) return fromEnv;
  try {
    accessSync("/output", constants.W_OK);
    return "/output";
  } catch {
    return join(process.cwd(), "output");
  }
}

// Step 4: Create the output directory if needed. mkdir recursive is a
// no-op when it already exists; never delete or chmod the directory
// itself, because in the grader it is a mount point we do not own.
const outDir = pickOutputDir();
mkdirSync(outDir, { recursive: true });

// Step 5: Write the tip as entry.txt with a single trailing newline.
// The gate counts characters of the file, so keep the payload exactly
// the one line plus that newline and nothing else.
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, TIP + "\n", "utf8");

// Step 6: Make the output file world-readable (0644) so the grader,
// which may read it as a different user than the one that ran us,
// can always open it. Only the file is chmodded, never the directory.
chmodSync(outPath, 0o644);

console.log(`wrote ${[...TIP].length} chars to ${outPath}`);
