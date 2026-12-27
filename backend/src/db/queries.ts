import { db } from ".";
import { eq } from "drizzle-orm";
import {
  users,
  products,
  comments,
  type User,
  type Product,
  type Comment,
  type newUser,
} from "./schema";

// write user queries
export async function createUser(data: newUser) {
  const [user] = await db.insert(users).values(data).returning();
  return user;
}

export async function updateUser(id: string, data: newUser) {
  const [user] = await db
    .update(users)
    .set(data)
    .where(eq(users.id, id))
    .returning();
  return user;
}

export async function getUserById(id: string) {
  return db.query.users.findFirst({ where: eq(users.id, id) });
}

export async function upsertUser(id: string, data: newUser) {
  if (await db.query.users.findFirst({ where: eq(users.id, id) }))
    return updateUser(id, data);
  return createUser(data);
}
