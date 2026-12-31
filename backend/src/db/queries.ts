import { db } from ".";
import {
  comments,
  newComment,
  newProduct,
  newUser,
  products,
  users,
} from "./schema";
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
  const userAlreadyExists = await getUserId(id);
  if (!userAlreadyExists) throw new Error("User not found");

  const [updatedUser] = await db
    .update(users)
    .set(data)
    .where(eq(users.id, id))
    .returning();
  return updatedUser;
}

export async function upsertUser(id: string, data: newUser) {
  const [user] = await db
    .insert(users)
    .values(data)
    .onConflictDoUpdate({
      target: users.id,
      set: data,
    })
    .returning();
  return user;
}

export async function createProduct(data: newProduct) {
  const [product] = await db.insert(products).values(data).returning();
  return product;
}

export async function updateProduct(id: string, data: Partial<newProduct>) {
  const [product] = await db
    .update(products)
    .set(data)
    .where(eq(products.id, id))
    .returning();
  return product;
}

export function findAllProducts() {
  return db.query.products.findMany({
    with: { user: true },
    orderBy: (products, { desc }) => [desc(products.createdAt)],
  });
}

export async function findProductById(id: string) {
  return db.query.products.findMany({
    where: eq(products.id, id),
    with: {
      user: true,
    },
    comments: {
      with: { user: true },
      orderBy: (comments, { desc }) => [desc(comments.createdAt)],
    },
  });
}

export async function findProductsByUserId(userId: string) {
  return db.query.products.findMany({
    where: eq(products.userId, userId),
    with: { user: true },
    orderBy: (products, { desc }) => [desc(products.createdAt)],
  });
}

export async function deleteProduct(productId: string) {
  const existingProduct = await findProductById(productId);
  if (!existingProduct) throw new Error("product id not found");

  const [product] = await db
    .delete(products)
    .where(eq(products.id, productId))
    .returning();

  return product;
}

export async function createComment(data: newComment) {
  const [comment] = await db.insert(comments).values(data).returning();
  return comment;
}

export async function updateComment(id: string, data: newComment) {
  const [product] = await db
    .update(comments)
    .set(data)
    .where(eq(comments.id, id))
    .returning();
  return product;
}

export async function findCommentsByProductId(productId: string) {
  return db.query.comments.findMany({
    where: eq(comments.productId, productId),
    with: {
      user: true,
    },
  });
}

export async function findCommentsByUserid(userId: string) {
  return db.query.comments.findMany({
    where: eq(comments.userId, userId),
  });
}

export async function findCommentById(id: string) {
  db.query.comments.findMany({
    where: eq(comments.id, id),
    with: {
      user: true,
    },
  });
}

export async function deleteComment(id: string) {
  const [product] = await db
    .delete(comments)
    .where(eq(comments.id, id))
    .returning();
  return product;
}
