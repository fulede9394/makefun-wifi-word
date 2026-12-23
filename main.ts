// One word for the Wi-Fi right now, picked from a small table of candidates
// scored by laugh-per-word. The winner gets printed with its note.
import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = { word: string; note: string; laugh: number };

const table: Candidate[] = [
  { word: "Glacial", note: "even the loading spinner got bored", laugh: 6 },
  { word: "Archaeological", note: "my emails arrive as historical documents", laugh: 9 },
  { word: "Dial-up", note: "somewhere, a modem just felt seen", laugh: 7 },
  { word: "Theoretical", note: "the speed exists, just not here", laugh: 8 },
];

const winner = table.reduce((best, c) =>
  c.laugh / (c.note.split(" ").length + 1) >
  best.laugh / (best.note.split(" ").length + 1)
    ? c
    : best,
);

const entry = `${winner.word} — ${winner.note}.`;
const noteWords = winner.note.split(" ").length;
if (noteWords > 8) throw new Error(`note has ${noteWords} words`);
if (winner.note.length + 1 > 100) throw new Error("note over 100 chars");
if (entry.length > 180) throw new Error(`entry too long: ${entry.length}`);
if (winner.word.includes(" ")) throw new Error("the word must be one word");

try {
  writeFileSync("/output/entry.txt", entry + "\n");
} catch {
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", entry + "\n");
}
console.log(entry);
console.log(`chars: ${entry.length}, note words: ${noteWords}`);
