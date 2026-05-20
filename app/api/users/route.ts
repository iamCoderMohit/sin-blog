import { db } from "@/db/drizzle";
import { user } from "@/db/schema/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    let existingUser = await db.query.user.findFirst({
      where: eq(user.username, body.username),
    });

    if (!existingUser) {
      const [newUser] = await db
        .insert(user)
        .values({
          username: body.username,
          password: body.pass,
        })
        .returning();

      existingUser = newUser;

      const token = jwt.sign(
        { id: existingUser.id, username: existingUser.username },
        process.env.JWT_SECRET!,
      );

      const cookieStore = await cookies()

      cookieStore.set("token", token, {
        httpOnly: true,
        secure: true,
        sameSite: "strict",
      });

      return NextResponse.json(
        {
          success: true,
          data: "user created",
        },
        {
          status: 200,
        },
      );
    } else {
      return NextResponse.json(
        {
          success: false,
          error: "user already exists",
        },
        {
          status: 409,
        },
      );
    }
  } catch (error) {
    console.error(error)
    return NextResponse.json(
      {
        success: false,
        error: "something went wrong",
      },
      {
        status: 500,
      },
    );
  }
}
