let someValue: unknown = "Hello world"

console.log((<string>someValue).length)
console.log((someValue as string).length)