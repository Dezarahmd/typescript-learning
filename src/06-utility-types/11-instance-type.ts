class Person {
    constructor(public name: string) {
        this.name = name
    }
}

type PersonInstance = InstanceType<typeof Person>
