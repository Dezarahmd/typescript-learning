type Ukuran = "kecil" | "sedang" | "besar";
type Status = "menunggu" | "diproses" | "siap" | "dibatalkan";

type Pesanan = {
  nama: string;
  ukuran: Ukuran;
  bawaGelasSendiri: boolean;
  status: Status;
};

function hitungHarga(data: Pesanan): number {
  let harga = 0;

  if (data.ukuran === "kecil") {
    harga = 18000;
  } else if (data.ukuran === "sedang") {
    harga = 24000;
  } else {
    harga = 30000;
  }

  if (data.bawaGelasSendiri) {
    harga -= 3000; // sama dengan: harga = harga - 3000
  }

  return harga;
}

function bisaDibatalkan(data: Pesanan): boolean {
  return data.status === "menunggu";
}

function buatRingkasan(data: Pesanan): string {
  const total = hitungHarga(data);
  return `Pesanan ${data.nama} (${data.ukuran}) - Rp${total} - Status: ${data.status}`;
}


const pesananRaka: Pesanan = {
    nama: "Raka",
    ukuran: "sedang",
    bawaGelasSendiri: true,
    status: "menunggu"
}

const pesananNadia: Pesanan = {
    nama: "Nadia",
    ukuran: "besar",
    bawaGelasSendiri: false,
    status: "diproses"
}

console.log(buatRingkasan(pesananRaka))
console.log("Bisa dibatalkan: ", bisaDibatalkan(pesananRaka))

console.log(buatRingkasan(pesananNadia))
console.log("Bisa dibatalkan: ", bisaDibatalkan(pesananNadia))