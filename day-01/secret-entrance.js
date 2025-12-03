import fs from "node:fs";

const data = fs.readFileSync("motions.txt", "utf-8");
const array = data.trim().split("\r\n");
console.log(array);

function findPassword(motions) {
  let sum = 50;
  let count = 0;
  for (const motion of motions) {
    sum += Number(dialAmount(motion));
    sum = checkSum(sum);
    if (sum === 0) {
      count++;
    }
  }
  return count;
}

function checkSum(sum) {
  if (sum > 100) {
    return sum - 100;
  } else if (sum < 0) return 100 + sum;
  else if (sum === 100) {
    return 0;
  }
  return sum;
}

function dialAmount(motion) {
  if (motion.slice(0, 1) === "L") {
    return normalize(motion.slice(1)) * -1;
  } else {
    return normalize(motion.slice(1));
  }
}

function normalize(value) {
  if (value >= 100) {
    return normalize(value - 100);
  }
  if (value <= -100) {
    return normalize(value + 100);
  }
  return value;
}

console.log(findPassword(array));
