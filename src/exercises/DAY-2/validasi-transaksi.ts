// ========================================
// 1. ENUM STATUS TRANSAKSI
// ========================================

enum StatusTransaksi {
    Menunggu = "Menunggu",
    Berhasil = "Berhasil",
    Ditolak = "Ditolak"
}

// ========================================
// 2. UNION LITERAL DAN TYPE ALIAS
// ========================================

type MetodePembayaran = "Transfer" | "E-Wallet" | "Tunai";

type DataTransaksi = {
    idTransaksi: string;
    namaPelanggan: string;
    nominal: unknown;
    metodePembayaran: MetodePembayaran;
    status: StatusTransaksi;
};

// ========================================
// 3. DATA SIMULASI TRANSAKSI
// ========================================

const transaksi1: DataTransaksi = {
    idTransaksi: "TRX001",
    namaPelanggan: "Andi",
    nominal: 150000,
    metodePembayaran: "Transfer",
    status: StatusTransaksi.Menunggu
};

const transaksi2: DataTransaksi = {
    idTransaksi: "TRX002",
    namaPelanggan: "Budi",
    nominal: "250000",
    metodePembayaran: "E-Wallet",
    status: StatusTransaksi.Menunggu
};

const transaksi3: DataTransaksi = {
    idTransaksi: "TRX003",
    namaPelanggan: "Citra",
    nominal: true,
    metodePembayaran: "Tunai",
    status: StatusTransaksi.Menunggu
};

const transaksi4: DataTransaksi = {
    idTransaksi: "TRX004",
    namaPelanggan: "Dinda",
    nominal: 5000,
    metodePembayaran: "Transfer",
    status: StatusTransaksi.Menunggu
};

const transaksi5: DataTransaksi = {
    idTransaksi: "TRX005",
    namaPelanggan: "Eko",
    nominal: 15000000,
    metodePembayaran: "E-Wallet",
    status: StatusTransaksi.Menunggu
};

// ========================================
// 4. MEMILIH TRANSAKSI
// ========================================

const transaksi: DataTransaksi = transaksi1;

// ========================================
// 5. VALIDASI DATA TRANSAKSI
// ========================================

let transaksiIsValid: boolean = false;
let alasanPenolakan: string = "";

if (transaksi.idTransaksi.trim() === "") {
    alasanPenolakan = "ID transaksi tidak valid";
} else if (transaksi.namaPelanggan.trim() === "") {
    alasanPenolakan = "Nama pelanggan tidak valid";
} else if (typeof transaksi.nominal !== "number") {
    alasanPenolakan = "Tipe data nominal tidak valid";
} else if (Number.isNaN(transaksi.nominal)) {
    alasanPenolakan = "Nominal bukan angka yang valid";
} else if (transaksi.nominal < 10000) {
    alasanPenolakan = "Nominal di bawah batas minimum";
} else if (transaksi.nominal > 10000000) {
    alasanPenolakan = "Nominal melebihi batas maksimum";
} else {
    transaksiIsValid = true;
}

// ========================================
// 6. TYPE NARROWING DAN TYPE ASSERTION
// ========================================

let nominalValid: number = 0;

if (transaksiIsValid && typeof transaksi.nominal === "number") {
    nominalValid = transaksi.nominal as number;
}

// ========================================
// 7. MENENTUKAN STATUS TRANSAKSI
// ========================================

if (transaksiIsValid) {
    transaksi.status = StatusTransaksi.Berhasil;
} else {
    transaksi.status = StatusTransaksi.Ditolak;
}

// ========================================
// 8. MENAMPILKAN LAPORAN TRANSAKSI
// ========================================

console.log("       LAPORAN TRANSAKSI");
console.log("-----------------------------------");
console.log(`ID Transaksi       : ${transaksi.idTransaksi}`);
console.log(`Nama Pelanggan     : ${transaksi.namaPelanggan}`);
console.log(`Nominal Diterima   : ${String(transaksi.nominal)}`);
console.log(`Tipe Data Nominal  : ${typeof transaksi.nominal}`);
console.log(`Metode Pembayaran  : ${transaksi.metodePembayaran}`);
console.log(`Status Transaksi   : ${transaksi.status}`);
console.log("-----------------------------------");

if (transaksiIsValid) {
    console.log(`Nominal Validasi   : Rp${nominalValid.toLocaleString("id-ID")}`);
    console.log("Transaksi berhasil melewati seluruh validasi.");
} else {
    console.log(`Alasan Penolakan   : ${alasanPenolakan}`);
}