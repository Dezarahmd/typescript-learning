function identity<T>(value: T): T {
    return value
}

console.log(identity<string>("hai anjg"))
console.log(identity<number>(0))

console.log(identity(90))