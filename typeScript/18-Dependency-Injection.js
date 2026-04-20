"use strict";
// ------------------ INTERFACE ------------------
// ------------------ CONCRETE IMPLEMENTATIONS ------------------
class StripeGateway {
    async processPayment(amount) {
        console.log("Stripe payment:", amount);
        return true;
    }
}
class PaypalGateway {
    async processPayment(amount) {
        console.log("PayPal payment:", amount);
        return true;
    }
}
// REQUIRED: BankTransferGateway
class BankTransferGateway {
    async processPayment(amount) {
        console.log("Bank Transfer payment:", amount);
        return true;
    }
}
// ------------------ PAYMENT PROCESSOR ------------------
class PaymentProcessor {
    gateway;
    constructor(gateway) {
        this.gateway = gateway;
    }
    async pay(amount) {
        const success = await this.gateway.processPayment(amount);
        if (success) {
            console.log("Payment successful");
        }
        else {
            console.log("Payment failed");
        }
    }
}
// ------------------ MOCK (SUCCESS) ------------------
class MockGateway {
    async processPayment(amount) {
        console.log("Mock payment:", amount);
        return true;
    }
}
// ------------------ MOCK (FAILURE) ------------------
class FailGateway {
    async processPayment(amount) {
        console.log("Mock failure:", amount);
        return false;
    }
}
// ------------------ USAGE ------------------
const stripe = new StripeGateway();
const paypal = new PaypalGateway();
const bank = new BankTransferGateway();
const processor1 = new PaymentProcessor(stripe);
processor1.pay(100);
const processor2 = new PaymentProcessor(paypal);
processor2.pay(200);
const processor3 = new PaymentProcessor(bank);
processor3.pay(300);
// Testing
const test1 = new PaymentProcessor(new MockGateway());
test1.pay(50);
const test2 = new PaymentProcessor(new FailGateway());
test2.pay(60);
