"use strict";
// primitive
let id = 101;
// union
let Status = "pending";
// tuple
let loc = [40, 50];
// object
let product = {
    id: id,
    name: "Laptop",
    price: 50000,
    location: loc
};
// function
let log = (msg) => {
    console.log("LOG:", msg);
};
// generic
let box = {
    value: product
};
// output
log("Product created");
console.log(product);
console.log(box);
