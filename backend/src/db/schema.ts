import { relations } from "drizzle-orm";
import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: text("id").notNull().primaryKey(),
  email: text("email").notNull().unique(),
  name: text("name"),
  createdAt: timestamp("created_at", { mode: "date" }).defaultNow(),
  updatedAt: timestamp("updated_at", { mode: "date" })
    .defaultNow()
    .$onUpdate(() => new Date()),
});

export const products = pgTable("products", {
  id: uuid("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => new Date()),
  userId: text("user_id").references(() => users.id, { onDelete: "cascade" }),
});

export const comments = pgTable("comments", {
  id: uuid("id").primaryKey(),
  userId: text("user_id").references(() => users.id, { onDelete: "cascade" }),
  productId: text("product_id").references(() => products.id, {
    onDelete: "cascade",
  }),
  content: text("content").notNull(),
  createdAt: timestamp("created_at", { mode: "date" }).defaultNow(),
});

export const userRelations = relations(users, ({ many }) => {
  return {
    comments: many(comments),
    products: many(products),
  };
});

export const productRelations = relations(products, ({ many, one }) => {
  return {
    comments: many(comments),
    user: one(users, { fields: [products.userId], references: [users.id] }),
  };
});

export type User = typeof users.$inferSelect;
export type newUser = typeof users.$inferInsert;

export type Product = typeof products.$inferSelect;
export type newProduct = typeof products.$inferInsert;

export type Comment = typeof comments.$inferSelect;
export type newComment = typeof comments.$inferInsert;
