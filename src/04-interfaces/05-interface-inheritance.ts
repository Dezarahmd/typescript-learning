interface Person {
    name: string
    age: number
}

interface Employee extends Person {
    employeeId: number
}

const employee1: Employee = {
    name: "joni",
    age: 90,
    employeeId: 2
}

console.log(employee1)