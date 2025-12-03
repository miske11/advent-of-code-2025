import fs from "node:fs";

const data = fs.readFileSync("motions.txt", "utf-8");
const array = data.trim().split("\r\n");

//starting point
let posIndex = 50;
let count = 0;

function dial(motion) {
  const direction = motion.slice(0, 1);
  const value = Number(motion.slice(1));

  switch (direction) {
    case "R":
      traverseArrayRight(value);
      break;
    case "L":
      traverseArrayLeft(value);
      break;
  }
}

function traverseArrayRight(value) {
  for (let i = 0; i < value; i++) {
    posIndex++;
    console.log(i, posIndex);
    if (posIndex === 100) {
      posIndex = 0;
    }
    checkCount();
  }
}

function traverseArrayLeft(value) {
  for (let i = 0; i < value; i++) {
    posIndex--;
    if (posIndex === -1) {
      posIndex = 99;
    }
    checkCount();
  }
}

function checkCount() {
  if (posIndex === 0) {
    count++;
  }
}

for (const motion of array) {
  dial(motion);
}

console.log(count);
