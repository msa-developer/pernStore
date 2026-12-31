import { db } from ".";
import { newUser, users } from "./schema";
import { eq } from "drizzle-orm";

export async function createUser(data: newUser) {
  const [user] = await db.insert(users).values(data).returning();
  return user;
}

export async function getUserId(id: string) {
  const [user] = await db.select().from(users).where(eq(users.id, id));
  return user;
}

export async function updateUser(id: string, data: newUser) {
  const [updatedUser] = await db
    .update(users)
    .set(data)
    .where(eq(users.id, id))
    .returning();
  return updatedUser;
}

export async function upsertUser(id: string, data: newUser) {
  const ifUserExists = await getUserId(id);
  if (ifUserExists) return updateUser(id, data);
  return createUser(data);
}
