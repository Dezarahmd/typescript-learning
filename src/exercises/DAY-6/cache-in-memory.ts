class MemoryCache<T> {
    private storage: Map<string, T> = new Map()

    set(key: string, value: T): void {
        this.storage.set(key, value)
    }

    get(key: string): T | undefined {
        return this.storage.get(key)
    }

    has(key: string): boolean {
        return this.storage.has(key)
    }

    delete(key: string): boolean {
        return this.storage.delete(key)
    }
}

// Kasus 1: Cache khusus string (token)
const tokenCache = new MemoryCache<string>();
tokenCache.set("auth", "abc-123");
console.log("Kasus 1 (ambil 'auth'):", tokenCache.get("auth"));

// Kasus 2: Cek key yang tidak ada
console.log("Kasus 2 (get tidak-ada):", tokenCache.get("tidak-ada"));
console.log("Kasus 2 (has tidak-ada):", tokenCache.has("tidak-ada"));

// Kasus 3: Cache khusus objek Product
interface Product {
    id: number;
    name: string;
    price: number;
}

const productCache = new MemoryCache<Product>();
productCache.set("p1", { id: 1, name: "Keyboard", price: 300000 });
console.log("Kasus 3 (ambil 'p1'):", productCache.get("p1"));

// Kasus 4: Hapus data lalu cek kembali
const deleted = productCache.delete("p1");
console.log("Kasus 4 (berhasil dihapus?):", deleted);
console.log("Kasus 4 (masih ada 'p1'?):", productCache.has("p1"));
