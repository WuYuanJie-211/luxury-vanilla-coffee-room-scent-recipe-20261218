import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry = `Espresso-Citrus Simmer Pot (545 g total)
1. Combine 545 g total in a small saucepan: 500 g water, 25 g whole dark-roast coffee beans, 10 g vanilla bean paste, 5 g cinnamon stick, and 5 g dried orange peel.
2. Bring to a gentle simmer over medium heat.
3. Drop heat to lowest setting and leave uncovered for 45 minutes.
4. Top up with hot water if levels drop below half.
Scent: Roasted espresso softened by creamy vanilla and bright citrus zest. Room scent only. Never leave a lit burner unattended.`;

const out = process.env.ENTRY_OUT || "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry, "utf8");
chmodSync(out, 0o644);

const readBack = readFileSync(out, "utf8");
if (readBack !== entry) throw new Error("read-back mismatch");
if (readBack.length < 1 || readBack.length > 800) {
  throw new Error(`entry length ${readBack.length} outside 1..800`);
}
console.log(`wrote ${out} (${readBack.length} chars)`);
