let productName: String = "Banana";

function printProduct(name: String): void {
    console.log("Product is: "+ name);
}

class Store {
    open() : void {
        console.log("Store is open");
    }
}

printProduct(productName);
let store = new Store();
store.open();
