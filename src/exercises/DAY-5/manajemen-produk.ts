interface Product {
    id: number
    name: string
    price: number
    stock: number
    category: string
    status: "active" | "inactive"
    description?: string
    discount?: number
    imageUrl?: string
}

const product1: Product = {
    id: 1,
    name: "Handphone",
    price: 1500000,
    stock: 10,
    category: "Eletctronics",
    status: "active",
    description: "HP keren",
    discount: 20,
    imageUrl: "img/hp"
}

const product2: Product = {
    id: 2,
    name: "T-Shirt",
    price: 50000,
    stock: 5,
    category: "Clothes",
    status: "inactive",
    discount: 50
}

const product3: Product = {
    id: 3,
    name: "Orange",
    price: 20000,
    stock: 25,
    category: "Fruit",
    status: "active",
    description: "buah enak"
}

const product4: Product = {
    id: 4,
    name: "Facewash",
    price: 80000,
    stock: 15,
    category: "Beauty",
    status: "inactive",
    imageUrl: "img/facewash"
}

const productList: Product[] = [
    product1,
    product2,
    product3,
    product4
]

productList.forEach(product => {
    console.log(product)
})