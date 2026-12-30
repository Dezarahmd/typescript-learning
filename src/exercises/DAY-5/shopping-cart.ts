interface Cart {
    name: string
    unitPrice: number
    purchaseAmount: number
}

interface DiscountRules {
    (initalTotalPrice: number): number
}

interface ShoppingCart {
    itemList: Cart[]
    addItem(item: Cart): void
    subtotal(): number
    checkout(discountRules: DiscountRules): number
}

const percentageDiscount: DiscountRules = (total) => total * 0.1
const fixedDiscount: DiscountRules = (total) => {
    if (total >= 100000) {
        return 50000
    }
    return 0
}

const cart: ShoppingCart = {
    itemList: [],

    addItem(item: Cart): void {
        this.itemList.push(item)
    },

    subtotal(): number {
        return this.itemList.reduce((total, item) => {
            return total + (item.unitPrice * item.purchaseAmount)
        }, 0)
    },

    checkout(discountRules: DiscountRules): number {
        if (this.itemList.length === 0) {
            console.log("keranjang kosong")
            return 0
        }

        const initialTotal = this.subtotal()

        const discount = discountRules(initialTotal)

        const finalTotal = Math.max(0, initialTotal - discount)

        console.log(`Total awal : ${initialTotal}`)
        console.log(`Potongan   : ${discount}`)
        console.log(`Total akhir: ${finalTotal}`)
        return finalTotal
    }
}

// Kasus 1: Keranjang kosong
console.log("=== Kasus 1: Keranjang Kosong ===");
cart.checkout(percentageDiscount);

// Isi keranjang untuk Kasus 2 & 3 (2x Mouse + 1x Keyboard = Rp 500.000)
cart.addItem({ name: "Mouse", unitPrice: 100000, purchaseAmount: 2 });
cart.addItem({ name: "Keyboard", unitPrice: 300000, purchaseAmount: 1 });

// Kasus 2: Diskon persentase 10%
console.log("\n=== Kasus 2: Diskon 10% ===");
cart.checkout(percentageDiscount);

// Kasus 3: Diskon nominal tetap (memenuhi syarat minimal Rp 100.000)
console.log("\n=== Kasus 3: Diskon Tetap (Memenuhi Syarat) ===");
cart.checkout(fixedDiscount);

// Kasus 4: Diskon nominal tetap (tidak memenuhi syarat, di bawah Rp 100.000)
console.log("\n=== Kasus 4: Diskon Tetap (Tidak Memenuhi Syarat) ===");
const cart2: ShoppingCart = {
  itemList: [],
  addItem(item: Cart): void {
    this.itemList.push(item);
  },
  subtotal(): number {
    return this.itemList.reduce((total, item) => total + item.unitPrice * item.purchaseAmount, 0);
  },
  checkout(discountRules: DiscountRules): number {
    if (this.itemList.length === 0) {
      console.log("Keranjang kosong");
      return 0;
    }
    const initialTotal = this.subtotal();
    const discount = discountRules(initialTotal);
    const finalTotal = Math.max(0, initialTotal - discount);
    console.log(`Total awal: Rp ${initialTotal}`);
    console.log(`Potongan  : Rp ${discount}`);
    console.log(`Total akhir: Rp ${finalTotal}`);
    return finalTotal;
  },
};

cart2.addItem({ name: "Kabel USB", unitPrice: 40000, purchaseAmount: 1 });
cart2.checkout(fixedDiscount);
