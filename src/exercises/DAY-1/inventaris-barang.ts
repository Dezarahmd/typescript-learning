type KodeBarang = string | number
type Barangnya = {
    kode: KodeBarang,
    nama: string,
    jumlahStok: number
}

function formatLabelKode(kode: KodeBarang): string {
    if (typeof kode == "string") {
        return kode.toUpperCase();
    }
    return `ID-${kode}`
}

function cariBarang(daftar: Barangnya[], kode: KodeBarang): Barangnya | undefined {
    return daftar.find((item) => item.kode === kode)
}

function cekAmbilStok(
    daftar: Barangnya[],
    kode: KodeBarang,
    jumlahDiminta: number
): string {
    const barang = cariBarang(daftar, kode)

    if (!barang) {
        return "barang tidak ada"
    }

    if (jumlahDiminta <= 0) {
        return "jumlah barang kurang dari 0"
    }

    if (jumlahDiminta > barang.jumlahStok) {
        return "stok tidak cukup"
    }

    const sisaStock = barang.jumlahStok - jumlahDiminta;
    return `Bisa Diambil, Sisa Stok: ${sisaStock}`
}