import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry = `Luxury Vanilla Coffee Room Spray (100 ml)

For one 100 ml glass spray bottle:
- 70 ml distilled water
- 25 ml vodka (or perfumer's alcohol), the emulsifier
- 3 ml roasted coffee oil (coffee absolute)
- 2 ml vanilla oleoresin (or vanilla absolute)

Method: Add the vodka first, then both oils; swirl until blended. Top up with distilled water, cap, and shake hard for 30 seconds. Rest 24 hours somewhere cool and dark, shaking once or twice. Shake before every use - oil and water separate.

Use: Mist 2-3 pumps into the centre of the room, never toward faces. Scent lasts 1-3 hours; reapply as needed.

Safety: Room air only - never on skin, eyes, pets, silk, leather, or polished wood. Patch-test fabrics first. Keep away from flames, heat, direct sunlight, and children.`;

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
