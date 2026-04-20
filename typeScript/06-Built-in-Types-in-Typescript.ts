let balance: number = 1000;
let osActive: boolean = true;
let accountName: string = "Savings Account";

let emptyValue: null = null;
let notDefined: undefined = undefined;

let user: object = {
    name: "Rekha",
    age: 30
};

const uniqueId: symbol = Symbol("id");

function printMessage(message: string): void {
    console.log(message);
}

function throwError(errorMessage: string): never {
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
