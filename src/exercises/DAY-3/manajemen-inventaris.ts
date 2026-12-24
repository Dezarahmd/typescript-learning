type DataBarang = {
    id: number,
    nama: string, 
    stok: number
}

const laptop: DataBarang = {
    id: 1,
    nama: "Laptop",
    stok: 15
}

const keyboard: DataBarang = {
    id: 2,
    nama: "keyboard",
    stok: 30
}

const mouse: DataBarang = {
    id: 3,
    nama: "Mouse",
    stok: 50
}

const daftarBarang: DataBarang[] = [
    laptop,
    keyboard,
    mouse
]

const tambahStok = (dataBarang: DataBarang, jumlahStok: number): void => {
    if (jumlahStok <= 0) {
        console.log("Jumlah penambahan harus lebih dari 0")
        return
    }

    dataBarang.stok += jumlahStok
}

const kurangiStok = (dataBarang: DataBarang, jumlahStok: number): void => {
    if (jumlahStok <= 0) {
        console.log("Jumlah pengurangan harus lebih dari 0")
        return
    }

    if (jumlahStok > dataBarang.stok) {
        console.log("Jumlah stok melebihi stok yang tersedia")
        return
    }

    dataBarang.stok -= jumlahStok
}

const informasiBarang = (dataBarang: DataBarang): void => {
    console.log("=== INFORMASI BARANG ===")
    console.log(`ID     : ${dataBarang.id}`)
    console.log(`Nama   : ${dataBarang.nama}`)
    console.log(`Stok   : ${dataBarang.stok}`)
}

function handleError(pesan: string): never {
    throw new Error(pesan)
}

type JenisOperasi = "tambah" | "kurangi"

function main(idBarang: number, jenisOperasi: JenisOperasi, jumlahStok: number){
    const barang = daftarBarang.find((item) => {
        return item.id === idBarang
    })

    if (barang === undefined) {
        handleError("Barang Tidak Ditemukan")
    }

    if (jenisOperasi === "tambah") {
        tambahStok(barang, jumlahStok)
    } else if (jenisOperasi === "kurangi") {
        kurangiStok(barang, jumlahStok)
    }

    informasiBarang(barang)
}

main(2, "tambah", 40)