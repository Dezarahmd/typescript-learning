class Product {
    readonly name: string;
    readonly price: number;

    constructor(name: string, price: number) {
        this.name = name
        this.price = price
    }

    displayProduct(): void {
        console.log(`Product: ${this.name}, Price: ${this.price}`)
    }
}

class Electronic extends Product {
    warranty: number;

    constructor(name: string, price: number, warranty: number) {
        super(name, price)
        this.warranty = warranty
    }

    displayElectronic(): void {
        super.displayProduct()
        console.log(`Warranty: ${this.warranty} years`)
    }
}

const electronic1 = new Electronic("Laptop", 5000, 2)

electronic1.displayElectronic()

// electronic1.name = "Komputer"