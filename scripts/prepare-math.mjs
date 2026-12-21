import { copyFileSync, cpSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const source = dirname(fileURLToPath(import.meta.resolve("katex")));
const destination = "public/v2/assets/katex";

mkdirSync(destination, { recursive: true });
for (const file of ["katex.mjs", "katex.min.css"]) {
  copyFileSync(join(source, file), join(destination, file));
}
cpSync(join(source, "fonts"), join(destination, "fonts"), { recursive: true });
copyFileSync(join(source, "..", "LICENSE"), join(destination, "LICENSE"));
