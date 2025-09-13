// const fs = require("fs");
import fs from "fs";

// Read README.md
const content = fs.readFileSync("README.md", "utf-8");

// Regex to capture question, code, options, and answer block
const regex =
  /#### \d+\.\s*(.*?)\n+```javascript\n([\s\S]*?)```([\s\S]*?)<details><summary><b>Answer<\/b><\/summary>\s*<p>\s*([\s\S]*?)<\/p>/g;

let matches;
const result = [];

while ((matches = regex.exec(content)) !== null) {
  let [_, question, code, optionsBlock, answerBlock] = matches;

  // Extract options (lines starting with "- 1:", "- 2:", etc.)
  const options = [];
  const optionRegex = /-\s*\d+:\s*(.*)/g;
  let optMatch;
  while ((optMatch = optionRegex.exec(optionsBlock)) !== null) {
    options.push(optMatch[1].trim());
  }

  // Clean up answer block
  let cleaned = answerBlock.replace(/#+\s*Answer:?/gi, "").trim();
  const lines = cleaned
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l);

  let answerLine = "";
  let explanation = "";

  if (lines.length > 0) {
    // If answer is a number, map it to option text
    const numMatch = lines[0].match(/^Answer:\s*(\d+)/i);
    if (numMatch) {
      const idx = parseInt(numMatch[1], 10) - 1;
      answerLine = options[idx] || lines[0]; // fallback if index not found
      explanation = lines.slice(1).join(" ");
    } else {
      // If answer is textual
      answerLine = lines[0].replace(/^Answer[:\s]*/i, "").trim();
      explanation = lines.slice(1).join(" ");
    }
  }

  result.push({
    question: question.trim(),
    code: code.trim(),
    options: options,
    answer: answerLine,
    explanation: explanation.trim(),
  });
}

// Save to file
fs.writeFileSync(
  "coding_exercises.json",
  JSON.stringify(result, null, 2),
  "utf-8"
);

console.log(
  `✅ Extracted ${result.length} questions with mapped answers to coding_exercises.json`
);
