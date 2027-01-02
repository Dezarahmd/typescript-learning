interface User {
    id?: number
    name?: string
    email?: string
}

const user: Required<User> = {
    id: 1,
    name: "roy",
    email: "roy@abcd"
}

console.log(user)