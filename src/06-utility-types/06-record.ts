type UserRoles = 'admin' | 'user' | 'guest'

const users: Record<UserRoles, string[]> = {
    admin: ['bob', 'pendo'],
    user: ['jack'],
    guest: []
}

console.log(users.admin)