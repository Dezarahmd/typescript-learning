class Box<T> {
    constructor(public content: T) {
        this.content = content
    }

    getContent(): T {
        return this.content
    }
}

let stringBox = new Box<string>("hai")
let numberBox = new Box<number>(80)

console.log(stringBox.getContent())
console.log(numberBox.getContent())