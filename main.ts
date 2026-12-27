import * as fs from "node:fs";

// Balanced brackets checker.
// Each input line is judged on its own: only the six characters
// ( ) [ ] { } count, every other character is ignored, and a line
// is balanced when every opener is closed by the matching kind
// later on the same line, in reverse order of opening.

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const [file] = fs.readdirSync(inputDir);
const data = fs.readFileSync(`${inputDir}/${file}`);

// Scan the raw bytes. The six brackets and the LF are all ASCII,
// and no byte of a multi-byte UTF-8 sequence is ASCII, so every
// other character (other scripts, emoji, a byte-order mark, NUL,
// separator and control characters) is skipped byte by byte and
// can never be mistaken for a bracket or a line ending. Lines end
// at an LF and nowhere else; each LF ends one line, empty lines
// included, and the stack starts afresh on the next line.
const LF = 0x0a;
const verdicts: string[] = [];
// The stack holds the closing bracket each open bracket waits for.
const stack: number[] = [];
let balanced = true;

for (let i = 0; i < data.length; i++) {
  const byte = data[i];
  if (byte === LF) {
    verdicts.push(balanced && stack.length === 0 ? "true" : "false");
    stack.length = 0;
    balanced = true;
  } else if (!balanced) {
    // This line is already unbalanced; only its LF still matters.
    continue;
  } else if (byte === 0x28) {
    stack.push(0x29); // ( waits for )
  } else if (byte === 0x5b) {
    stack.push(0x5d); // [ waits for ]
  } else if (byte === 0x7b) {
    stack.push(0x7d); // { waits for }
  } else if (byte === 0x29 || byte === 0x5d || byte === 0x7d) {
    if (stack.pop() !== byte) {
      balanced = false;
    }
  }
  // Every other byte is ignored entirely.
}
// The brief ends the file with one trailing LF, so the scan above
// has already judged every line. If a final line ever lacked its
// LF, judge it too rather than dropping it.
if (data.length > 0 && data[data.length - 1] !== LF) {
  verdicts.push(balanced && stack.length === 0 ? "true" : "false");
}

const outName = file.endsWith(".in") ? `${file.slice(0, -3)}.out` : `${file}.out`;
const output = verdicts.length === 0 ? "" : verdicts.join("\n") + "\n";
fs.writeFileSync(`${outputDir}/${outName}`, output);
