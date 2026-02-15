import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { request } from "../api/request"

export default function Register() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate()

    const submit = async e => {
        e.preventDefault()

        if (!email || !password) {
            alert("Заполните все поля")
            return
        }

        await request("/register", {
            method: "POST",
            body: JSON.stringify({ email, password })
        })

        navigate("/login")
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

            <button>Регистрация</button>
        </form>
    )
}
