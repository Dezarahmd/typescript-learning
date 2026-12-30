type Notification = "Email" | "SMS" | "App"

interface Employee {
    id: number
    name: string
    email: string
    notificationChannel: Notification
    phoneNumber?: string
    division?: string
}

function profileSummary(employee: Employee): void {
    const division = employee.division ?? "Umum"
    const phoneNumber = employee.phoneNumber ?? "Belum tersedia"
    let notificationMessage: string = ""

    if (employee.notificationChannel === "SMS" && !employee.phoneNumber) {
        notificationMessage = "Peringatan SMS tidak bisa dikirim karena nomor telepon belum diisi"
    } else {
        notificationMessage = `notifikasi aktif via ${employee.notificationChannel}`
    }

    console.log(`=== Employee summary profile ===`)
    console.log(`id     : ${employee.id}`)
    console.log(`name   : ${employee.name}`)
    console.log(`Division: ${division}`)
    console.log(`email  : ${employee.email}`)
    console.log(`phone  : ${phoneNumber}`)
    console.log(`notification : ${notificationMessage}`)
}

const employee1: Employee = {
    id: 101,
    name: "Budi",
    email: "budi@perusahaan.com",
    notificationChannel: "Email"
}

const employee2: Employee = {
    id: 102,
    name: "Siti",
    email: "siti@perusahaan.com",
    division: "Keuangan",
    notificationChannel: "SMS"
}

const employee3: Employee = {
    id: 103,
    name: "Andi",
    email: "andi@perusahaan.com",
    division: "IT",
    phoneNumber: "08123456789",
    notificationChannel: "SMS"
}

profileSummary(employee1)
profileSummary(employee2)
profileSummary(employee3)