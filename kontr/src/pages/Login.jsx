import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { request } from "../api/request"
import { useAuthStore } from "../store/authStore"

export default function Login() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const login = useAuthStore(state => state.login)
    const navigate = useNavigate()

    const submit = async e => {
        e.preventDefault()

        if (!email || !password) {
            alert("Заполните все поля")
            return
        }

        const res = await request("/auth", {
            method: "POST",
            body: JSON.stringify({ email, password })
        })

        login(res.data, res.token)
        navigate("/posts")
    }

    return (
        <form onSubmit={submit}>
            <input
                placeholder="Email"
                value={email}
                onChange={e => setEmail(e.target.value)}
            />

            <input
                type="password"
                placeholder="Пароль"
                value={password}
                onChange={e => setPassword(e.target.value)}
            />

            <button>Войти</button>
        </form>
    )
}
