function hitungSubtotal(hargaSatuan: number, jumlahPembelian: number): number {
  return hargaSatuan * jumlahPembelian;
}

type JenisPelanggan = "Reguler" | "Silver" | "Gold";

function hitungDiskon(
  subtotal: number,
  jenisPelanggan: JenisPelanggan = "Reguler",
): number {
  if (jenisPelanggan === "Gold") {
    return subtotal * 0.1;
  } else if (jenisPelanggan === "Silver") {
    return subtotal * 0.05;
  } else {
    return 0;
  }
}

function hitungVoucher(subtotal: number, kodeVoucher?: string): number {
  if (kodeVoucher === "HEMAT10" && subtotal >= 100000) {
    return 10000;
  } else if (kodeVoucher === "HEMAT25" && subtotal >= 250000) {
    return 25000;
  } else if (kodeVoucher === "HEMAT50" && subtotal >= 500000) {
    return 50000;
  } else {
    return 0;
  }
}

function informasiVoucher(subtotal: number, kodeVoucher?: string): string {
  const potongan = hitungVoucher(subtotal, kodeVoucher);

  if (kodeVoucher === undefined) {
    return "Voucher tidak digunakan";
  } else if (potongan > 0) {
    return "Voucher berhasil digunakan";
  } else if (
    kodeVoucher === "HEMAT10" ||
    kodeVoucher === "HEMAT25" ||
    kodeVoucher === "HEMAT50"
  ) {
    return "Minimum belanja belum terpenuhi";
  } else {
    return "Kode voucher tidak valid";
  }
}

function totalPembayaran(
  subtotal: number,
  nominalDiskon: number,
  nominalVoucher: number,
): number {
  const total = subtotal - nominalDiskon - nominalVoucher;

  if (total < 0) {
    return 0;
  }

  return total;
}

function validasiTransaksi(
  namaProduk: string,
  hargaSatuan: number,
  jumlahPembelian: number,
): string {
  if (namaProduk.trim() === "") {
    return "Nama produk tidak valid";
  } else if (!Number.isFinite(hargaSatuan)) {
    return "Harga satuan tidak valid";
  } else if (hargaSatuan < 1000) {
    return "Harga satuan dibawah minimum";
  } else if (jumlahPembelian < 1) {
    return "Jumlah pembelian minimal 1";
  } else if (jumlahPembelian > 100) {
    return "jumlah pembelian maksimal 100";
  } else if (!Number.isInteger(jumlahPembelian)) {
    return "Jumlah pembelian harus bilangan bulat";
  } else {
    return "";
  }
}

function prosesTransaksi(
  namaProduk: string,
  hargaSatuan: number,
  jumlahPembelian: number,
  jenisPelanggan: JenisPelanggan = "Reguler",
  kodeVoucher?: string,
): void {
  const hasilValidasi = validasiTransaksi(
    namaProduk,
    hargaSatuan,
    jumlahPembelian,
  );

  if (hasilValidasi !== "") {
    console.log(hasilValidasi);
    return;
  }

  const subtotal = hitungSubtotal(hargaSatuan, jumlahPembelian);

  const nominalDiskon = hitungDiskon(subtotal, jenisPelanggan);

  const nominalVoucher = hitungVoucher(subtotal, kodeVoucher);

  const pesanVoucher = informasiVoucher(subtotal, kodeVoucher);

  const totalBayar = totalPembayaran(subtotal, nominalDiskon, nominalVoucher);

  console.log("========== RETAIL STORE ==========");
  console.log(`Nama produk      : ${namaProduk}`);
  console.log(`Harga satuan     : Rp${hargaSatuan}`);
  console.log(`Jumlah pembelian : ${jumlahPembelian}`)
  console.log(`Jenis Pelanggan  : ${jenisPelanggan}`)
  console.log(`Subtotal         : ${subtotal}`)
  console.log(`Diskon Member    : ${nominalDiskon}`)
  console.log(`Kode Voucher     : ${kodeVoucher === undefined ? "Tidak ada" : kodeVoucher}`)
  console.log(`Potongan voucher : ${nominalVoucher}`)
  console.log(`Informasi Voucher: ${pesanVoucher}`)
  console.log(`Total pembayaran : ${totalBayar}`)
}

prosesTransaksi("Monitor", 750000, 2, "Gold", "HEMAT50")
