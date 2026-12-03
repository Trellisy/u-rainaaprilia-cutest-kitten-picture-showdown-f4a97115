import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Cutest Kitten Picture Showdown — one AI-generated picture, 1024x683,
// 135,905 bytes, under the 1 MiB / 1024x1024 gate.
// The picture was drawn in advance and ships with the repo: a tiny grey
// tabby asleep curled inside a cream knitted slipper, one paw tucked under
// its chin, warm morning light. The program only copies it to the output
// directory and verifies the copy byte-for-byte; it generates nothing at
// run time, so the judged image is exactly the image in this repo.
const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

const wanted = createHash("sha256").update(readFileSync(source)).digest("hex");
const got = createHash("sha256").update(readFileSync(target)).digest("hex");
if (wanted !== got) {
  throw new Error(`entry.png copy mismatch: ${got} != ${wanted}`);
}
if (statSync(target).size > 1048576) {
  throw new Error("entry.png is over the 1 MiB gate");
}

// u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115: second in-session edit; entry unchanged, output identical.
