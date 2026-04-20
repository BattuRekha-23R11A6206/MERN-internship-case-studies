//Primitive alias
type ProductID = number;

//Union alias
type OrderStatus = "pending" | "shipped" | "returned";

//Tuple alias
type Coordinate = [number, number];

//Object alias
type Product = {
    id: ProductID;
    name: string;
    price: number;
    location: Coordinate;
};

//Function alias
type Logger = (msg: string) => void;

//Generic alias
type Container<T> = {
    value: T;
};

// primitive
let id: ProductID = 101;

// union
let Status: OrderStatus = "pending";

// tuple
let loc: Coordinate = [40, 50];

// object
let product: Product = {
    id: id,
    name: "Laptop",
    price: 50000,
    location: loc
};

// function
let log: Logger = (msg) => {
    console.log("LOG:", msg);
};

// generic
let box: Container<Product> = {
    value: product
};

// output
log("Product created");
console.log(product);
console.log(box);