// Lesson 9 перероблене
// Array
const logItems = (array) => {
  for (let i = 0; i < array.length; i++) {
    console.log(i + 1, array[i]);
  }
};
logItems(["Mango", "Poly", "Ajax"]);

// Engraving
const calculateEngravingPrice = (message, pricePerWord) => {
  const text = message.split(" ").length;
  const total = text * pricePerWord;
  return total;
};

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
};
console.log(findLongestWord("Hi World!"));

// Symbols
const formatString = (string) => {
  if (string.length <= 40) {
    return string;
  } else {
    return string.slice(0, 40) + "...";
  }
};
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
};

console.log(checkForSpam("I can make a promise, because I like spam"));

// Input
let input;
const number = [];
let total = 0;
while (true) {
  input = prompt("Write numbers");
  if (input === null) {
    break;
  }
  number.push(Number(input));
}
for (const elem of number) {
  total += elem;
}
console.log(total);
// Lesson 9 перероблене

// Counter
const numbers = [1, 5, 8, 12, 3, 15, 7, 20];
const words = ["кіт", "собака", "миша", "папуга", "хомяк"];

// Функція countItems тут
const countItems = (array, condition) => {
  let count = 0;
  for (const elem of array) {
    if (condition(elem)) {
      count++;
    }
  }
  return count;
};

// Умови для перевірки:
const isEven = (num) => num % 2 === 0;
const isLarge = (num) => num > 10;
const isShort = (word) => word.length <= 3;

// Тестування
console.log("Парних чисел:", countItems(numbers, isEven));
console.log("Чисел більше 10:", countItems(numbers, isLarge));
console.log("Коротких слів:", countItems(words, isShort));

// Calc
const calculate = (a, b, operation) => {
  return operation(a, b);
};
const add = (a, b) => {
  return a + b;
};
const subtract = (a, b) => {
  return a - b;
};
const multiply = (a, b) => {
  return a * b;
};
const divide = (a, b) => {
  if (b === 0) {
    return "Помилка: на 0 не можна ділити";
  } else {
    return a / b;
  }
};
console.log(calculate(10, 5, add)); // Повинно показати 15
console.log(calculate(10, 5, subtract)); // Повинно показати 5
console.log(calculate(10, 5, multiply)); // Повинно показати 50
console.log(calculate(10, 5, divide)); // Повинно показати 2
console.log(calculate(10, 0, divide)); // Повинно показати помилку

// Generator
const repeatMessage = (times, messageCreator) => {
  for (let i = 0; i < times; i++) {
    console.log(messageCreator(i));
  }
};

const message = (i) => `Повідомлення № ${i + 1}`;
const evenOdd = (i) => i % 2 === 0 ? `${i} Парне` : `${i} Непарне`;

repeatMessage(3, message);
repeatMessage(5, evenOdd);