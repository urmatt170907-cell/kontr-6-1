import { Link, useLocation } from "react-router-dom"
import { useAuthStore } from "../store/authStore"

export default function Header() {
    const { user, logout } = useAuthStore()
    const { pathname } = useLocation()

    if (pathname === "/login" || pathname === "/register") return null

    return (
        <header style={{ display: "flex", justifyContent: "space-between", padding: 10 }}>
            <div>{user ? `Привет, ${user.email}` : "Гость"}</div>

            <div style={{ display: "flex", gap: 10 }}>
                {!user && <Link to="/login">Вход</Link>}
                {!user && <Link to="/register">Регистрация</Link>}

                {user && <Link to="/create">Создать пост</Link>}
                {user && <button onClick={logout}>Выход</button>}
            </div>
        </header>
    )
}
