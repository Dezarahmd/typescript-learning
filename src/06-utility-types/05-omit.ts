interface User {
    id: number
    name: string
    email: string
}

type User1 = Omit<User, 'email'> 

const user: User1 = {
    id: 1,
    name: "subianto"
}

console.log(user)