
// PART 1 — Exercise 1: Tonnage Validation

let procurementTonnage = 1200;  

let isValidTonnage = procurementTonnage >= 1000;

console.log("Tonnage valid:", isValidTonnage); 



// PART 1 — Exercise 2: Strictness Check

let costStr = "5000";
let costNum = 5000;

console.log(costStr == costNum);   // true
console.log(costStr === costNum);  // false




// PART 2 — Exercise 3: Complex Validation

let dealerName = "Kato";
let costUgx = 15000;

let isRecordValid =
    dealerName.length >= 2 &&
    costUgx >= 10000;

console.log("Record valid:", isRecordValid);




//   PART 2 — Exercise 4: Date Logging
 

const date = new Date();

let day = date.getDate();
let month = date.getMonth() + 1; // months start at 0
let year = date.getFullYear();

let receiptDate = `Sale on: ${day}/${month}/${year}`;

console.log(receiptDate);
