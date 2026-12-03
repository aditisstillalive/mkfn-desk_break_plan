// Seven-Day Desk-Break Plan — make.fun entry.
// Writes a day-by-day, five-minute, no-equipment desk-break plan to /output/entry.txt.
// Gate: UTF-8, 1 to 1000 characters, not only white space.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PLAN = `7-Day Desk Break: 5 min a day, no equipment. Move slowly, never to pain.
Every day ends with eye rest (look 6 m away for 20 s, 3 times) and 3 slow breaths.
Mon 10:30 Neck: 5 chin tucks, hold 3 s; ear toward shoulder 20 s each side; 4 slow breaths, 4 s in, 6 s out.
Tue 15:00 Shoulders: 10 backward rolls; 8 shoulder-blade squeezes, hold 3 s; palm over closed eyes 30 s.
Wed 11:00 Back: 8 seated cat-cows; gentle seated twist 20 s each side; stand, reach up 10 s, twice.
Thu 14:00 Wrists: arm out, palm up, ease fingers back 20 s each; 10 fist-and-spread; 3 sighs: inhale, top-up sniff, long exhale.
Fri 10:00 Legs: 10 sit-to-stands from a non-rolling chair; 15 calf raises holding the desk; walk 1 min.
Sat 11:00 Posture: back to a wall, head, shoulders and hips touching, 30 s; then sit tall, feet flat, screen at eye level.
Sun anytime Reset: repeat your favourite day; finish with 6 breaths, 4 s in, 6 s out.`;

const MAX_CHARS = 1000;

function checkGate(text: string): void {
  const chars = [...text].length;
  if (text.trim().length === 0) throw new Error("plan is only white space");
  if (chars > MAX_CHARS) throw new Error(`plan is ${chars} chars; gate allows ${MAX_CHARS}`);
  for (const day of ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]) {
    if (!text.includes(`\n${day} `)) throw new Error(`plan is missing ${day}`);
  }
}

checkGate(PLAN);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PLAN, "utf8");
console.log(`wrote ${[...PLAN].length} chars`);
