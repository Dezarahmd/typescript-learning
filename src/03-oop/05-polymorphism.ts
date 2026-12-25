class Animal {
    makeSound() {
        console.log(`Some generic animal sound`)
    }
}

class Dog extends Animal {
    makeSound(): void {
        console.log(`Au auu`)
    }
}

class Cat extends Animal {
    makeSound(): void {
        console.log(`miaw`)
    }
}

const kucing = new Cat()
const anjing = new Dog()
anjing.makeSound()
kucing.makeSound()