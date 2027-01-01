function getFirstAndLast<T>(items: T[]): {first: T | undefined; last: T | undefined} {
    const first = items[0]
    const last = items[items.length - 1]
    return {first, last}
}

function filterItems<T>(items: T[], predicate: (item: T) => boolean): T[] {
    return items.filter(predicate)
}

interface Product {
    name: string;
    price: number;
}

const products: Product[] = [
    { name: "Keyboard", price: 300000 },
    { name: "Mouse", price: 100000 },
    { name: "Monitor", price: 1500000 },
];

const expensiveProducts = filterItems(products, (item) => item.price > 200000);
console.log("Kasus 3 (Produk > 200.000):", expensiveProducts);

const fruits = ["apel", "jeruk", "mangga", "alpukat"];

const startsWithA = filterItems(fruits, (item) => item.startsWith("a"));
console.log("Kasus 4 (Awalan 'a'):", startsWithA);


console.log(getFirstAndLast([10, 20, 30, 40]))
console.log(getFirstAndLast<string>([]))