import { useEffect } from "react"
import { request } from "../api/request"
import { usePostStore } from "../store/postStore"

export default function Posts() {
    const { posts, setPosts } = usePostStore()

    useEffect(() => {
        request("/products").then(res => {
            if (Array.isArray(res)) setPosts(res)
            else if (Array.isArray(res.data)) setPosts(res.data)
            else setPosts([])
        })
    }, [])

    return (
        <div>
            {posts.map(post => (
                <div key={post.id}>
                    <h3>{post.title}</h3>
                    <p>{post.summary}</p>
                </div>
            ))}
        </div>
    )
}
