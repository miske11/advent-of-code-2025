import fs from "node:fs";

const code = fs.readFileSync("ranges.txt", "utf8");

const ranges = code.split(",");

let sum = 0;

const isEven = (num) => (num % 2 == 0 ? true : false);

for (const range of ranges) {
  const [start, end] = range.split("-").map(Number);
  for (let i = start; i < end; i++) {
    if (isSymmetric(i)) {
      sum += i;
    }
  }
}

function isSymmetric(number) {
  const stringified = String(number);
  if (isEven(stringified.length)) {
    if (
      stringified.slice(0, stringified.length / 2) ===
      stringified.slice(stringified.length / 2)
    ) {
      return true;
    } else {
      return false;
    }
  } else {
    return false;
  }
}

console.log(sum);
