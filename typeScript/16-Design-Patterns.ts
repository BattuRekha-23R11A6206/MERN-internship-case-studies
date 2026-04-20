// Observer Pattern

interface Observer {
    update(message: string): void;
}

class Customer implements Observer {
    update(message: string): void {
        console.log("Customer:", message);
    }
}

class Inventory implements Observer {
    update(message: string): void {
        console.log("Inventory:", message);
    }
}

class PromotionSystem implements Observer {
    update(message: string): void {
        console.log("Promotion:", message);
    }
}

class DrinkOrder {
    private observers: Observer[] = [];

    addObserver(obs: Observer): void {
        this.observers.push(obs);
    }

    notifyAll(message: string): void {
        for (let o of this.observers) {
            o.update(message);
        }
    }

    completeOrder(): void {
        this.notifyAll("Drink ready!");
    }
}

// Usage
let order = new DrinkOrder();
order.addObserver(new Customer());
order.addObserver(new Inventory());
order.addObserver(new PromotionSystem());

order.completeOrder();