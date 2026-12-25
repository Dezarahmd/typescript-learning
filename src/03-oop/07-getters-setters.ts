class Person {
    constructor(private _age: number) {
        this._age = _age
    }

    get age(): number {
        return this._age
    }

    set age(newAge: number) {
        if (newAge > 0) {
            this._age = newAge
        } else {
            console.log("invalid age")
        }
    }
}

const person1 = new Person(20)

console.log(person1.age)

person1.age = 22

console.log(person1.age)