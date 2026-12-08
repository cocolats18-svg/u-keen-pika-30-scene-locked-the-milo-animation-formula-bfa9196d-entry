import { writeFileSync, mkdirSync } from "node:fs";

// Scene-locked animation formula for Milo the Orange Cat and the Rain Lantern.
// 277 chars: character lock, scene-by-scene beats, sound lock, tool chain + settings.
const formula =
  "MILO: orange tabby, green eyes, red scarf, 1:1 head:body, frozen. S1 rain street: low angle, teal, rain -18dB, piano. S2 lantern: glow, 60Hz hum. S3 glow spreads: dolly-in amber. Runway Gen-4 24fps 9:16 seed7 CFG7 motion5; reuse seed+sheet, check whiskers/scarf/glow per scene.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, formula, "utf8");
