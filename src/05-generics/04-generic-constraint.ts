function logLength<T extends {length: number}>(item: T): void {
    console.log(item.length)
}

logLength("Anjing")
logLength([1,2,3,4,5])