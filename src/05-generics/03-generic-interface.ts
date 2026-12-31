interface User<T, U> {
    name: T
    age: U
}

const user1: User<string, number> = {
    name: "Konz",
    age: 99
}

console.log(user1)