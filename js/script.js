// Lesson 9 перероблене
// Array
const logItems = (array) => {
  for (let i = 0; i < array.length; i++) {
    console.log(i + 1, array[i]);
  }
}
logItems(["Mango", "Poly", "Ajax"]);

// Engraving
const calculateEngravingPrice = (message, pricePerWord) => {
  const text = message.split(" ").length;
  const total = text * pricePerWord;
  return total;
}

console.log(calculateEngravingPrice("Hello World!", 67));

// Longest word
const findLongestWord = (string) => {
  const str = string.split(" ");
  let word = str[0];
  for (const elem of str) {
    if (elem.length > word.length) {
      word = elem;
    }
  }
  return word;
}
console.log(findLongestWord("Hi World!"));

// Symbols
const formatString = (string) => {
  if (string.length <= 40) {
    return string;
  } else {
    return string.slice(0, 40) + "...";
  }
}
console.log(
  formatString(
    "HJGGGJGHGJGHJKGHJGHJHKGHJGHKGHGHKGHJGKKKKKKKKKKKKKKKHJGKKKKKKKKKK",
  ),
);

// Spam
const checkForSpam = (message) => {
  if (message.includes("spam" || "sale")) {
    return true;
  } else {
    return false;
  }
}

console.log(checkForSpam("I can make a promise, because I like spam"));

// Input
let input;
const numbers = [];
let total = 0;
while (true) {
  input = prompt("Write numbers");
  if (input === null) {
    break;
  }
  numbers.push(Number(input));
}
for (const elem of numbers) {
  total += elem;
}
console.log(total);
// Lesson 9 перероблене