"use client"

import axios from "axios"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function New(){
    const [title, setTitle] = useState("")
    const [content, setContent] = useState("")
    const [loading, setLoading] = useState(false)

    const router = useRouter()

    async function create() {
        try {
            setLoading(true)
            await axios.post("/api/blogs", {title, content})
            setLoading(false)

            router.push("/feed")
        } catch (error) {
            console.error(error)
            setLoading(false)
        }
    }
    return <div className="flex flex-col gap-4">
        <input type="text" placeholder="title"
        className="border p-2"
        onChange={(e) => setTitle(e.target.value)}
        />

        <input type="text" placeholder="content" 
        className="border p-2"
        onChange={(e) => setContent(e.target.value)}
        />

        <button className="border cursor-pointer"
        onClick={create}
        >{loading ? "loading..." : "Create"}</button>
    </div>
}