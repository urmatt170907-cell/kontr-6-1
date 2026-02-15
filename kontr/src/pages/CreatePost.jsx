import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { request } from "../api/request"

export default function CreatePost() {
    const [title, setTitle] = useState("")
    const [summary, setSummary] = useState("")
    const navigate = useNavigate()

    const submit = async e => {
        e.preventDefault()
        await request("/posts", {
            method: "POST",
            body: JSON.stringify({ title, summary })
        })
        navigate("/posts")
    }

    return (
        <form onSubmit={submit}>
            <input value={title} onChange={e => setTitle(e.target.value)} />
            <textarea value={summary} onChange={e => setSummary(e.target.value)} />
            <button>Создать</button>
        </form>
    )
}
