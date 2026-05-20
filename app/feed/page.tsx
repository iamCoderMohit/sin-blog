"use client"

import BlogCard from "@/components/BlogCard"
import axios from "axios"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function Feed(){
    const [blogs, setBlogs] = useState([])
    const [loading, setLoading] = useState(false)

    const router = useRouter()

    useEffect(() => {
        getBlogs()
    }, [])

    async function getBlogs() {
        try {
            setLoading(true)
            const blogs = await axios.get("/api/blogs")
            setBlogs(blogs.data.data)
            setLoading(false)
        } catch (error) {
            console.error(error)
            setLoading(false)
        }
    }
    return <div>
        <button className="border cursor-pointer mb-5"
        onClick={() => router.push("/new")}
        >New Blog</button>
        {loading ? "loading" : 
        <div className="flex flex-col gap-4">
            {blogs.map((blog: any) => (
            <BlogCard username={blog.author?.username || "user"} content={blog.content} title={blog?.title || "blog title"} />
        ))}
        </div>
        }
    </div>
}