import { relations } from "drizzle-orm";
import { blog, user } from "./schema";

export const userRelations = relations(user, ({many}) => ({
    blogs: many(blog)
}))

export const blogRelations = relations(blog, ({one}) => ({
    author: one(user, {
        fields: [blog.ownerId],
        references: [user.id]
    })
}))