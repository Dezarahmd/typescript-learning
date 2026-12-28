abstract class Vehicle {
    private _available: boolean = false
    constructor(readonly id: number, public brand: string, protected year: number, available: boolean) {
        Vehicle.totalVehicles++
        this._available = available
    }

    static totalVehicles: number = 0

    static getTotalVehicles(): number {
        return Vehicle.totalVehicles
    }

    abstract calculateRentalCost(totalDays: number): number 

    get available(): boolean {
        return this._available
    }

    set available(status: boolean) {
        this._available = status
    }

    rentVehicle(): boolean {
        if (this.available === false) {
            console.log(`Kendaraan sedang disewa`)
            return false
        }
        this.available = false
        return true
    }

    returnVehicle(): boolean {
        if (this.available === true) {
            console.log(`Kendaraan tidak sedang disewa`)
            return false
        }
        this.available = true
        return true
    }

    showInformation(){
        console.log(`=== INFORMASI KENDARAAN ===`)
        console.log(`ID         : ${this.id}`)
        console.log(`Brand      : ${this.brand}`)
        console.log(`Year       : ${this.year}`)
        console.log(`Available  : ${this.available}`)
    }
}

class Car extends Vehicle {
    constructor(id: number, brand: string, year: number, available: boolean, protected rentalPricePerDay: number){
        super(id, brand, year, available)
    }

    override calculateRentalCost(totalDays: number): number {
        if (totalDays <= 0 ) {
            console.log(`Total hari harus lebih dari 0`)
            return 0
        }

        if (!Number.isInteger(totalDays)) {
            console.log(`Total hari harus bilangan bulat`)
            return 0
        }
        return this.rentalPricePerDay * totalDays * 1.2
    }
}

class Motorcycle extends Vehicle {
    constructor(id: number, brand: string, year: number, available: boolean, protected rentalPricePerDay: number){
        super(id, brand, year, available)
    }
    override calculateRentalCost(totalDays: number): number {
        if (totalDays <= 0 ) {
            console.log(`Total hari harus lebih dari 0`)
            return 0
        }

        if (!Number.isInteger(totalDays)) {
            console.log(`Total hari harus bilangan bulat`)
            return 0
        }
        return this.rentalPricePerDay * totalDays
    }
}

const car = new Car(1, "Toyota", 2024, true, 100000)
const motorcycle = new Motorcycle(2, "Honda", 2023, true, 50000)

console.log("\n=== TEST CAR ===")
console.log("3 hari:", car.calculateRentalCost(3))
console.log("0 hari:", car.calculateRentalCost(0))
console.log("-2 hari:", car.calculateRentalCost(-2))
console.log("1.5 hari:", car.calculateRentalCost(1.5))

console.log("\n=== TEST MOTORCYCLE ===")
console.log("3 hari:", motorcycle.calculateRentalCost(3))
console.log("0 hari:", motorcycle.calculateRentalCost(0))
console.log("-2 hari:", motorcycle.calculateRentalCost(-2))
console.log("1.5 hari:", motorcycle.calculateRentalCost(1.5))