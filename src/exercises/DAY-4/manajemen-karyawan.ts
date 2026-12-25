abstract class Karyawan {
    constructor(readonly id: number, public nama: string, protected jabatan: string) {
        Karyawan.totalKaryawan++
    }

    abstract hitungGaji(): number;

    static totalKaryawan: number = 0

    static getTotalKaryawan(): number {
        return Karyawan.totalKaryawan
    }
    
}

class KaryawanTetap extends Karyawan {
    private _gajiPokok: number = 0

    constructor(id: number, nama: string, jabatan: string, protected tunjangan: number, gajiPokok: number) {
        super(id, nama, jabatan)
        this.gajiPokok = gajiPokok
    }

    override hitungGaji(): number {
        return this._gajiPokok + this.tunjangan
    }

    get gajiPokok(): number {
        return this._gajiPokok
    }

    set gajiPokok(gaji: number) {
        if (gaji <= 0) {
            console.log("gaji pokok harus lebih dari 0")
            return
        }
        this._gajiPokok = gaji
    }

}

class KaryawanKontrak extends Karyawan {
    constructor(id: number, nama: string, jabatan: string, protected upahHarian: number, protected jumlahHariKerja: number) {
        super(id, nama, jabatan)
    }

    override hitungGaji(): number {
        return this.upahHarian * this.jumlahHariKerja
    }
}

const karyawan1 = new KaryawanTetap(1, "Dezar", "Frontend Dev", 5, 100)
const karyawan2 = new KaryawanKontrak(2, "Aji", "Backend Dev", 2, 10)


const daftarKaryawan: Karyawan[] = [
    karyawan1,
    karyawan2
]

daftarKaryawan.forEach(karyawan => {
    console.log(karyawan.hitungGaji())
})