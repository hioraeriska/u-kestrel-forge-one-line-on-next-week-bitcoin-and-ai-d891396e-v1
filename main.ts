// One-line prediction entry: emits one fixed sentence to entry.txt.
import * as fs from "node:fs";
import * as path from "node:path";

const opening =
  "Bitcoin hits $200,000 by Sunday and my AI agent Gary divorces me, takes half the wallet, and keeps the dog: ";
const closing = "the dog is a node.";

const prediction = opening + closing;
const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

fs.mkdirSync(destination, { recursive: true });
fs.writeFileSync(path.join(destination, "entry.txt"), prediction, "utf8");
