interface User {
    name: string
    age: number
    isAdmin?: boolean
    greet(): string
}

const user3: User = {
    name: "joni",
    age: 90,
    isAdmin: true,
    greet() {
        return `helo there ${this.name}`
    }
}

console.log(user3.greet())