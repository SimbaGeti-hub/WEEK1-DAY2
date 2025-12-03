// 1. Comments and Documentation
// This is a single-line comment.
/*
   This is a multi-line comment
   explaining the purpose of the code.
*/
console.log("Comments added.");


// 2. Variable Declaration with let
let age = 20;
let name = "Simba";
console.log(age, name);


// 3. Variable Declaration with const
const country = "Uganda";
const pi = 3.14;
console.log(country, pi);


// 4. Checking Data Types
let x = 45;
let y = "Hello";
let z = true;
console.log(typeof x);
console.log(typeof y);
console.log(typeof z);


// 5. String Data Type
let firstName = "Simba";
let lastName = "Geti";
let fullName = firstName + " " + lastName;
console.log(fullName);

let message = "Welcome " + firstName;
console.log(message);


// 6. Number Data Type
let num1 = 10;
let num2 = 5;

console.log(num1 + num2);
console.log(num1 - num2);
console.log(num1 * num2);
console.log(num1 / num2);


// 7. Boolean Data Type
let isStudent = true;
let isWorking = false;

console.log(isStudent && isWorking);
console.log(isStudent || isWorking);
console.log(!isStudent);


// 8. Undefined vs Null
let a;
let b = null;

console.log(a);        // undefined
console.log(b);        // null
console.log(typeof a); // "undefined"
console.log(typeof b); // "object"


// 9. Using typeof Operator
console.log(typeof 100);
console.log(typeof "Code");
console.log(typeof true);
console.log(typeof undefined);
console.log(typeof null);   


// 10. Console.log() Practice
console.log("Debugging values:");
console.log("Age:", age);
console.log("Full name:", fullName);
console.log("Country:", country);
