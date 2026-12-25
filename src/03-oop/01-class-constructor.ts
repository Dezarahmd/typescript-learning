class Product {
    name: string;
    price: number;

    constructor(name: string, price: number) {
        this.name = name
        this.price = price
    }

    displayProduct(): void {
        console.log(`Product: ${this.name}, Price: ${this.price}`)
    }
}

const product1 = new Product("laptop", 19000)
const product2 = new Product("ANjay", 7000)

console.log(product1.displayProduct())
product1.displayProduct()
