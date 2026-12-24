type MetodePembayaran = "transfer" | "ewallet" | "virtual_account"

type DataPengguna = {
    id: number,
    nama: string,
    saldo: number
}

const pengguna: DataPengguna = {
    id: 1,
    nama: "Haji isam",
    saldo: 500000
}

function hitungBiayaAdmin(metodePembayaran: MetodePembayaran): number {
    if (metodePembayaran === "transfer") {
        return 2500
    } else if (metodePembayaran === "ewallet") {
        return 1000
    } else {
        return 4000
    }
}

function validasiPembayaran(pengguna: DataPengguna, nominalPembayaran: number, metodePembayaran: MetodePembayaran): string {
    if (!Number.isFinite(nominalPembayaran) || nominalPembayaran <= 0) {
        return "Nominal pembayaran tidak valid"
    }

    const biayaAdmin = hitungBiayaAdmin(metodePembayaran)
    const totalPembayaran = nominalPembayaran + biayaAdmin

    if (pengguna.saldo < totalPembayaran) {
        return "Saldo tidak mencukupi"
    }

    return ""
}

function prosesPembayaran(pengguna: DataPengguna, nominalPembayaran: number, metodePembayaran: MetodePembayaran, callback: CallbackNotifikasi) {
    const hasilValidasi = validasiPembayaran(pengguna, nominalPembayaran, metodePembayaran)

    if (hasilValidasi !== ""){
        kirimNotifikasi(hasilValidasi, callback)
        return
    } 

    const biayaAdmin = hitungBiayaAdmin(metodePembayaran)
    const totalPembayaran = nominalPembayaran + biayaAdmin
    pengguna.saldo -= totalPembayaran
    kirimNotifikasi(`halo ${pengguna.nama}, pembayaran sebesar ${nominalPembayaran} berhasil`, callback)

    console.log("=== TRANSAKSI BERHASIL ===")
    console.log(`Nominal Pembayaran : ${nominalPembayaran}`)
    console.log(`Biaya Admin        : ${biayaAdmin}`)
    console.log(`Total Pembayaran   : ${totalPembayaran}`)
    console.log(`Sisa Saldo         : ${pengguna.saldo}`)
}

type CallbackNotifikasi = (pesan: string) => void

function kirimNotifikasi(pesan: string, callback: CallbackNotifikasi): void {
    callback(pesan)
}

function tampilkanNotifikasi(pesan: string): void {
    console.log(pesan)
}

prosesPembayaran(pengguna, 10000, "transfer", tampilkanNotifikasi)
