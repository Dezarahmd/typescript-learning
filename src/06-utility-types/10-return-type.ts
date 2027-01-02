function getUser() {
    return {
        id: 1,
        name: "joni"
    }
}

type UserReturnType = ReturnType<typeof getUser>
