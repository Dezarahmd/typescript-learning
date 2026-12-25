class Calculator {
    static pi: number = 3.14

    static calculateArea(radius: number): number {
        return Calculator.pi * radius * radius
    }
}

console.log(Calculator.calculateArea(5))