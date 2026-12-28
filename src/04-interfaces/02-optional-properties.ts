interface User {
    name: string
    age: number
    isAdmin?: boolean
}

const user2: User = {
    name: "john doe",
    age: 90
}

console.log(user2)