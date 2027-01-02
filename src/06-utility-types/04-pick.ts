interface User {
    id: number
    name: string
    email: string
}

type UserInfo = Pick<User, 'id' | 'name'>

const userInfo: UserInfo = {
    id: 1,
    name: "Susih"
}

console.log(userInfo)