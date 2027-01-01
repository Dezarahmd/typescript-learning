interface ApiResponse<T = string> {
    success: boolean
    message: string
    data: T | null
}

function createSuccessResponse<T>(data: T, message: string = "Permintaan berhasil"): ApiResponse<T> {
    return {
        success: true, 
        message, 
        data
    }
}

function createFailedResponse<T>(message: string): ApiResponse<null> {
    return {
        success: false,
        message,
        data: null
    }
}

const defaultResponse: ApiResponse = {
    success: true,
    message: "OK",
    data: "Server berjalan normal"
}
console.log(defaultResponse)

interface Product {
    id: number
    name: string
    price: number
}

const laptop: Product = {
    id: 1,
    name: "Laptop",
    price: 8000000
}
const productResponse = createSuccessResponse(laptop)
console.log(productResponse)

const statusCodesResponse = createSuccessResponse(
    [100, 200, 300], "Daftar kode status berhasil diambil"
)
console.log(statusCodesResponse)

const errorResponse = createFailedResponse("Data tidak ditemukan")
console.log(errorResponse)