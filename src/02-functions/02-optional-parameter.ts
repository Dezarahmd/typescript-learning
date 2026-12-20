function greet(name: string, age?: number): string {
    if (age) {
        return `Hello, ${name}, You are ${age} years old`
    } else {
        return `Hello, ${name}`
    }
}

console.log(greet("dejar", 20))
console.log(greet("ayam"))