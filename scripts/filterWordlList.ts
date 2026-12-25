import { readFileSync, writeFileSync } from "fs";

const words = readFileSync("public/words.txt").toString().split("\n");
const wordsOfLengthSix = words.filter((word) => word.length === 6);
console.log(wordsOfLengthSix.length);

writeFileSync("public/words-len-6.txt", wordsOfLengthSix.join("\n"));

writeFileSync(
  "src/data/words.ts",
  `export const WORDS_OF_LENGTH_SIX = [\n  ${wordsOfLengthSix.map((word) => `"${word}"`).join(",\n  ")},\n];\n`,
);
