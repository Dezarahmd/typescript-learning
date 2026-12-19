enum StatusPengiriman {
    Menunggu = "Menunggu",
    Diproses = "Diproses",
    Dikirim = "Dikirim",
    Diterima = "Diterima",
    Dibatalkan = "Dibatalkan"
}

type Identitas = {
    resi: string;
    nama: string;
    berat: number;
    status: StatusPengiriman;
    catatan?: string;
};

// DATA PAKET

const paket1: Identitas = {
    resi: "JKT001",
    nama: "Andi",
    berat: 2.5,
    status: StatusPengiriman.Menunggu,
    catatan: "Barang mudah pecah"
};

// VALIDASI DATA PAKET

let paketValid: boolean = false;

if (paket1.resi.trim() === "") {
    console.log("Nomor resi tidak valid");

} else if (paket1.nama.trim() === "") {
    console.log("Nama penerima tidak valid");

} else if (!(paket1.berat > 0) || paket1.berat === Infinity) {
    console.log("Berat paket tidak valid");

} else if (paket1.status !== StatusPengiriman.Menunggu) {
    console.log("Status awal tidak valid");

} else {
    paketValid = true;
    console.log("Paket berhasil didaftarkan");
}

// PERUBAHAN STATUS PAKET

if (paketValid) {

    let statusTujuan: string = "Diproses";

    if (
        (
            paket1.status === StatusPengiriman.Menunggu &&
            (
                statusTujuan === StatusPengiriman.Diproses ||
                statusTujuan === StatusPengiriman.Dibatalkan
            )
        ) ||
        (
            paket1.status === StatusPengiriman.Diproses &&
            (
                statusTujuan === StatusPengiriman.Dikirim ||
                statusTujuan === StatusPengiriman.Dibatalkan
            )
        ) ||
        (
            paket1.status === StatusPengiriman.Dikirim &&
            statusTujuan === StatusPengiriman.Diterima
        )
    ) {
        paket1.status = statusTujuan;
        console.log("Status berhasil diperbarui");

    } else {
        console.log("Perubahan status ditolak");
    }

    // MENAMPILKAN INFORMASI PAKET

    console.log("Nomor resi:", paket1.resi);
    console.log("Nama penerima:", paket1.nama);
    console.log("Berat paket:", paket1.berat);
    console.log("Status saat ini:", paket1.status);
    console.log("Catatan:", paket1.catatan || "Tidak ada");
}