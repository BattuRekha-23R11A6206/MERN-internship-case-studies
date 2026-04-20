type Transaction = {
    id: number;
    type: "checkout" | "return" | "cancelled" | "priority";
};

const transactions: Transaction[] = [
    { id: 1, type: "checkout" },
    { id: 2, type: "cancelled" },
    { id: 3, type: "return" },
    { id: 4, type: "priority" },
    { id: 5, type: "checkout" }
];

// FOR LOOP
let total = 0;

for (let i = 0; i < transactions.length; i++) {
    let tx = transactions[i];

    if (tx.type === "cancelled") continue;

    if (tx.type === "priority") {
        console.log("Priority found, stopping");
        break;
    }

    console.log("Processing:", tx.id, tx.type);
    total++;
}

console.log("Total processed:", total);

// WHILE LOOP
let queue = [...transactions];
let count = 0;

while (queue.length > 0) {
    let tx = queue.shift()!;

    if (tx.type === "cancelled") continue;

    console.log("While processed:", tx.id);
    count++;
}

// DO-WHILE
let i = 0;
let returns = 0;

do {
    let tx = transactions[i];

    if (tx.type === "return") {
        console.log("Return:", tx.id);
        returns++;
    }

    i++;
} while (i < transactions.length);

// FOR-OF
let visitors = ["Alice", "Bob", "Carol"];

for (let v of visitors) {
    console.log("Visitor:", v);
}

// FOR-IN
let inventory: { [key: string]: number } ={
    book1: 5,
    book2: 3
};

for (let key in inventory) {
    console.log(key, inventory[key]);
}

/*
// for-of
let arr = [10, 20, 30];
for (let x of arr) {
    console.log(x);
}

// for-in
let obj = { a: 1, b: 2 };
for (let key in obj) {
    console.log(key);
}*/