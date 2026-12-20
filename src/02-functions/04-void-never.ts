// void function 
function logMessage(message: string): void {
    console.log(message)
}

// never function
function throwError(message: string): never {
    throw new Error(message)
}