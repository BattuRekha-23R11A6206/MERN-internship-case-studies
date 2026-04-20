"use strict";
// 1. displayMember (optional parameter)
function displayMember(id, name, email) {
    console.log("ID:", id, "Name:", name);
    if (email)
        console.log("Email:", email);
}
// 2. calculateFines (rest parameter)
function calculateFines(...fines) {
    let total = 0;
    for (let f of fines) {
        total += f;
    }
    return total;
}
// 3. membershipFee (default parameter)
function membershipFee(price, discount = 0.1) {
    return price - price * discount;
}
// 4. callback function
function greetVisitor(name, callback) {
    callback(name);
}
const vipGreet = (name) => {
    console.log("Welcome VIP", name);
};
const normalGreet = (name) => {
    console.log("Hello", name);
};
// 5. recursion
function factorial(n) {
    if (n <= 1)
        return 1;
    return n * factorial(n - 1);
}
function generateReport(data, format) {
    if (format === "json") {
        return JSON.stringify(data);
    }
    return data.map(d => d.toString()).join("\n");
}
// ------------------ USAGE ------------------
// displayMember
displayMember(1, "Battu");
displayMember(2, "Rekha", "rekha@gmail.com");
// calculateFines
console.log("Fines:", calculateFines(5, 10, 2.5));
// membershipFee
console.log("Fee (default):", membershipFee(100));
console.log("Fee (20%):", membershipFee(100, 0.2));
// greetVisitor (callback)
greetVisitor("Alice", vipGreet);
greetVisitor("Bob", normalGreet);
// factorial
console.log("Factorial of 5:", factorial(5));
// generateReport
let books = [{ title: "1984" }, { title: "TS Guide" }];
console.log("Text Report:\n", generateReport(books));
console.log("JSON Report:\n", generateReport(books, "json"));
