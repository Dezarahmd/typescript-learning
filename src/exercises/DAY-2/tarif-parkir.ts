const enum Tarif {
    Motor = 2000,
    Mobil = 5000,
    Truk = 10000
}

type JenisPelanggan = "Reguler" | "Member"

type KondisiTiket = "Tersedia" | "Hilang"

type DataParkir = {
    nopol: string,
    jenisKendaraan: Tarif,
    durasiParkir: number,
    jenisPelanggan: JenisPelanggan,
    kondisiTiket: KondisiTiket
}

const dataParkir1 : DataParkir = {
    nopol: "B 1234 ABC",
    jenisKendaraan: Tarif.Motor,
    durasiParkir: 1,
    jenisPelanggan: "Reguler",
    kondisiTiket: "Tersedia"
}

const dataParkir2 : DataParkir = {
    nopol: "B 5678 XYZ",
    jenisKendaraan: Tarif.Mobil,
    durasiParkir: 4,
    jenisPelanggan: "Member",
    kondisiTiket: "Tersedia"
}

const dataParkir3 : DataParkir = {
    nopol: "B 9012 DEF",
    jenisKendaraan: Tarif.Truk,
    durasiParkir: 2,
    jenisPelanggan: "Member",
    kondisiTiket: "Hilang"
}

let dataParkirIsValid : boolean = false

if (dataParkir1.nopol.trim() === "") {
    console.log("Nomor polisi tidak valid")
} else if (dataParkir1.durasiParkir < 1) {
    console.log("Durasi parkir tidak valid")
} else if (dataParkir1.durasiParkir > 24) {
    console.log("Durasi melebihi batas maksimal")
} else if (dataParkir1.durasiParkir % 1 !== 0) {
    console.log("Durasi harus bilangan bulat")
} else {
    dataParkirIsValid = true
    console.log("Data parkir valid")
}

let tarifDasar : number = 0

if (dataParkirIsValid === true) {
    tarifDasar =  dataParkir1.jenisKendaraan * dataParkir1.durasiParkir
}

let diskon : number = 0
let denda : number = 0
let totalBayar : number = 0

if (dataParkirIsValid === true) {
    if (dataParkir1.jenisPelanggan === "Member") {
        diskon = tarifDasar * 0.2
    }

    if (dataParkir1.kondisiTiket === "Hilang") {
            denda = 50000
    }
    totalBayar = tarifDasar - diskon + denda
}

let namaKendaraan : string = ""

switch (dataParkir1.jenisKendaraan) {
    case Tarif.Motor:
        namaKendaraan = "Motor"
        break
    
    case Tarif.Mobil:
        namaKendaraan = "Mobil"
        break
    
    case Tarif.Truk:
        namaKendaraan = "Truk"
        break
}

if (dataParkirIsValid === true) {
    console.log("       STRUK PEMBAYARAN PARKIR     ")
    console.log(`Nomor Polisi       : ${dataParkir1.nopol}`)
    console.log(`Jenis Kendaraan    : ${namaKendaraan}`)
    console.log(`Durasi Parkir      : ${dataParkir1.durasiParkir}`)
    console.log(`Jenis Pelanggan    : ${dataParkir1.jenisPelanggan}`)
    console.log(`Kondisi Tiket      : ${dataParkir1.kondisiTiket}`)
    console.log('-----------------------------------')
    console.log(`Tarif Dasar        : ${tarifDasar}`)
    console.log(`Diskon             : ${diskon}`)
    console.log(`Denda              : ${denda}`)
    console.log('-----------------------------------')
    console.log(`Total Pembayaran   : ${totalBayar}`)
}

