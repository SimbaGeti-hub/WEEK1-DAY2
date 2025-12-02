// Exercise 1: String Concatenation Challenge

let dealerName = "Karibu Supermart";
let location = "Kampala";
let product = "Sugar";

let message1 = "Dealer: " + dealerName + " | Location: " + location + " | Product: " + product;

console.log(message1);



// Exercise 2: Template Literal Practice

let dealerName2 = "Karibu Supermart";
let location2 = "Kampala";
let product2 = "Sugar";

let message2 = `Dealer: ${dealerName2} | Location: ${location2} | Product: ${product2}`;

console.log(message2);



// Exercise 3: Type Checking and Conversion

let value1 = "123";
let value2 = 456;
let value3 = "true";

// Check types
console.log(typeof value1);
console.log(typeof value2);
console.log(typeof value3);

// Convert string to number
let numberConverted = Number(value1);
console.log(numberConverted, typeof numberConverted);

// Convert number to string
let stringConverted = String(value2);
console.log(stringConverted, typeof stringConverted);

// Convert string to boolean
let booleanConverted = Boolean(value3);
console.log(booleanConverted, typeof booleanConverted);



// Exercise 4: String Method Challenge

let text = "   hello world from Karibu   ";

// Trim whitespace
let trimmed = text.trim();

// Convert to upper case
let upper = trimmed.toUpperCase();

// Convert to lower case
let lower = trimmed.toLowerCase();

// Check for a word
let containsWorld = trimmed.includes("world");

// Replace a word
let replaced = trimmed.replace("Karibu", "Refactory");

// Split into array
let splitWords = trimmed.split(" ");

console.log(trimmed);
console.log(upper);
console.log(lower);
console.log(containsWorld);
console.log(replaced);
console.log(splitWords);
