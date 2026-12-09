// A cat audits the household food budget and files a two-star review.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const review =
  "Two stars: $48 salmon for dinner guests gone by 9, skin in the trash by 9:04, 12 dry biscuits for me at 6:03 a.m. called breakfast. Strangers get dinner; family gets rations.";

function checkGate(text: string): void {
  if (text.length < 1 || text.length > 199) {
    throw new Error(`entry length ${text.length} outside gate 1-199`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
}

checkGate(review);

const outputPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, review + "\n", "utf8");
console.log(`wrote ${review.length} chars to ${outputPath}`);
console.log(review);
