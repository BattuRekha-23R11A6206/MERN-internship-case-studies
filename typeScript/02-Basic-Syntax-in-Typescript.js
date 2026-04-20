"use strict";
let productName = "Banana";
function printProduct(name) {
    console.log("Product is: " + name);
}
class Store {
    open() {
        console.log("Store is open");
    }
}
printProduct(productName);
let store = new Store();
store.open();
