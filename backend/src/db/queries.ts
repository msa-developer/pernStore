import { eq } from "drizzle-orm";
import { db } from ".";
import {
  comments,
  newComment,
  newProduct,
  newUser,
  products,
  users,
} from "./schema";

export async function createUser(data: newUser) {
  const [user] = await db.insert(users).values(data).returning();
  return user;
}

export async function updateUser(id: string, data: Partial<newUser>) {
  const userExists = db.query.users.findFirst({
    where: eq(users.id, id),
  });
  if (!userExists) throw new Error("Error in users function");

  const [user] = await db
    .update(users)
    .set(data)
    .where(eq(users.id, id))
    .returning();
  return user;
}

export async function upsertUser(data: newUser) {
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

export async function findAllProducts() {
  return db.query.products.findMany({
    with: {
      user: true,
    },
  });
}

export async function findProductById(productId: string) {
  return db.query.products.findMany({
    where: eq(products.id, productId),
    with: {
      user: true,
      comments: {
        with: {
          user: true,
        },
      },
    },
  });
}

export async function findProductByUserId(userId: string) {
  return db.query.products.findMany({
    where: eq(products.userId, userId),
    with: {
      user: true,
      comments: {
        with: {
          user: true,
        },
      },
    },
  });
}

export async function deleteProduct(id: string) {
  const productExists = await findProductById(id);
  if (!productExists) throw new Error("product not found");

  const [product] = await db
    .delete(products)
    .where(eq(products.id, id))
    .returning();
  return product;
}

export async function createComment(data: newComment) {
  const [comment] = await db.insert(comments).values(data).returning();
  return comment;
}

export async function updateComment(id: string, data: Partial<newComment>) {
  const [comment] = await db
    .update(comments)
    .set(data)
    .where(eq(comments.id, id))
    .returning();
  return comment;
}

export async function findCommentById(id: string) {
  return db.query.comments.findMany({
    where: eq(comments.id, id),
    with: {
      user: true,
    },
  });
}

export async function deleteComment(id: string) {
  const commentExists = await findCommentById(id);
  if (!commentExists) throw new Error("comment not found");

  const [comment] = await db
    .delete(comments)
    .where(eq(comments.id, id))
    .returning();
  return comment;
}

export async function findCommentByProductId(productId: string) {
  return db.query.comments.findFirst({
    where: eq(comments.productId, productId),
    with: {
      user: true,
    },
  });
}

export async function findCommentByUserId(userId: string) {
  return db.query.comments.findMany({
    where: eq(comments.userId, userId),
    with: {
      user: true,
    },
  });
}
