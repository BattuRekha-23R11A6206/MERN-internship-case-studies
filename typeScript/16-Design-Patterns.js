"use strict";
// Observer Pattern
class Customer {
    update(message) {
        console.log("Customer:", message);
    }
}
class Inventory {
    update(message) {
        console.log("Inventory:", message);
    }
}
class PromotionSystem {
    update(message) {
        console.log("Promotion:", message);
    }
}
class DrinkOrder {
    observers = [];
    addObserver(obs) {
        this.observers.push(obs);
    }
    notifyAll(message) {
        for (let o of this.observers) {
            o.update(message);
        }
    }
    completeOrder() {
        this.notifyAll("Drink ready!");
    }
}
// Usage
let order = new DrinkOrder();
order.addObserver(new Customer());
order.addObserver(new Inventory());
order.addObserver(new PromotionSystem());
order.completeOrder();
