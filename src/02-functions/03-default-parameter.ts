function greet(name: string = "guest"): string {
    return `Hello ${name}`
}

console.log(greet())
console.log(greet("jancuk"))