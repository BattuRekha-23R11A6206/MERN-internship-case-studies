"use strict";
let balance = 1000;
let osActive = true;
let accountName = "Savings Account";
let emptyValue = null;
let notDefined = undefined;
let user = {
    name: "Rekha",
    age: 30
};
const uniqueId = Symbol("id");
function printMessage(message) {
    console.log(message);
}
function throwError(errorMessage) {
    throw new Error(errorMessage);
}
//example usage
// function loop(): never {
//     while (true) {}
// }
console.log(balance);
console.log(osActive);
console.log(accountName);
console.log(emptyValue);
console.log(notDefined);
console.log(user);
console.log(uniqueId);
printMessage("Welcome to TypeScript!");
// throwError("This is an error message.");
