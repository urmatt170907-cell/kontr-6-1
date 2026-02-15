import { create } from "zustand"

const safeParse = key => {
    try {
        const item = localStorage.getItem(key)
        return item ? JSON.parse(item) : null
    } catch {
        return null
    }
}

export const useAuthStore = create(set => ({
    user: safeParse("user"),
    token: localStorage.getItem("token") || null,

    login: (data, token) => {
        localStorage.setItem("user", JSON.stringify(data))
        localStorage.setItem("token", token)
        set({ user: data, token })
    },

    logout: () => {
        localStorage.removeItem("user")
        localStorage.removeItem("token")
        set({ user: null, token: null })
    }
}))
