abstract class Animal {
    abstract makeSound(): void 
}

class Dog extends Animal {
    makeSound(): void {
        console.log('aug aug')
    }
}

const dog = new Dog
dog.makeSound()