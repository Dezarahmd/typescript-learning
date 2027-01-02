interface User {
    id: number
    name: string
}

const user: Readonly<User> = {
    id: 1,
    name: "jon"
}

// user.name = "alice" <- can't assign because it is a readonly property