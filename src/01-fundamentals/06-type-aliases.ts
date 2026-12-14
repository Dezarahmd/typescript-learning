// type aliases
type ID = string | number

let userID: ID

userID = "konz123"

console.log(userID)

type User = {
    id: number,
    name: string,
    isOnline: boolean
}

const user1: User = {
    id: 1,
    name: "joko",
    isOnline: true
}

const user2: User = {
    id: 2,
    name: "widodo",
    isOnline: false
}

console.log(user1, user2)