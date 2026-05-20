import { db } from "@/db/drizzle"
import { blog } from "@/db/schema"
import { getCurrentUser } from "@/lib/auth"
import { NextResponse } from "next/server"

export async function POST(request:Request) {
    try {
        const body = await request.json()

        const user = await getCurrentUser()

        if(!user) {
            return NextResponse.json({
                success: false,
                error: "unauthorized"
            }, {
                status: 401
            })
        }

        await db.insert(blog).values({
            title: body.title,
            content: body.content,
            //@ts-ignore
            ownerId: user.id
        })

        return NextResponse.json({
            success: true,
            data: "blog created"
        }, {
            status: 200
        })
    } catch (error) {
        return NextResponse.json({
            success: false,
            error: "something went wrong"
        }, {
            status: 500
        })
    }
}

export async function GET(request:Request) {
    try {
        const blogs = await db.query.blog.findMany({
            with: {
                author: {
                    columns: {
                        username: true
                    }
                }
            }
        })

        return NextResponse.json({
            success: true,
            data: blogs
        }, {
            status: 200
        })
    } catch (error) {
        return NextResponse.json({
            success: false,
            error: "something went wrong"
        }, {
            status: 500
        })
    }
}