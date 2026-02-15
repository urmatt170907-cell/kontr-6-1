export const API = "https://8cf5003dc0ce95fb.mokky.dev"

export const request = async (url, options = {}) => {
    const res = await fetch(API + url, {
        headers: { "Content-Type": "application/json" },
        ...options
    })
    return res.json()
}
