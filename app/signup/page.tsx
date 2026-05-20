"use client"

import axios from "axios"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function Signup() {
    const [username, setUsername] = useState("")
    const [pass, setPass] = useState("")
    const [loading, setLoading] = useState(false)
    const router = useRouter()

    async function signup() {
        try {
            setLoading(true)
            const res = await axios.post("/api/users", {username, pass})
            router.push("/feed")
            setLoading(false)
        } catch (error) {
            console.error("something went wrong")
            setLoading(false)
        }
    }

    return <div>
        <input type="text" placeholder="username"
        className="border"
        onChange={(e) => setUsername(e.target.value)}
        />
        <input type="password" name="" id="" placeholder="password" className="border"
        onChange={(e) => setPass(e.target.value)}
        />
        <button
        onClick={signup}
        className="border cursor-pointer">{loading ? "loading..." : "Sign up"}</button>
    </div>
}