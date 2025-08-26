const readlineSync = require('readline-sync');

// 1. Prompt user for a word or phrase
let userInput = readlineSync.question("Enter a word or phrase: ");

// 2. Prompt user for an index number
let index = readlineSync.question("Enter an index to look up a character: ");

// 3. Convert index to a number
index = parseInt(index);

// 4. Check if index is within bounds
if (index >= 0 && index < userInput.length) {
  // 5. Use bracket notation to get character
  let character = userInput[index];
  
  // 6. Print the character
  console.log(`The character at index ${index} is: '${character}'`);
} else {
  console.log("Invalid index. Please enter a number between 0 and " + (userInput.length - 1));
}
