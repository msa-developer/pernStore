import { relations } from "drizzle-orm";
import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: text("id").notNull().primaryKey(),
  imgUrl: text("img_url"),
  createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { mode: "date" })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
});

export const products = pgTable("products", {
  id: uuid("id").notNull().primaryKey(),
  userId: text("id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  description: text("description").notNull(),
  createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { mode: "date" })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
});

export const comments = pgTable("comments", {
  id: uuid("id").notNull().primaryKey(),
  productId: uuid("id")
    .notNull()
    .references(() => products.id, { onDelete: "cascade" }),
  userId: text("id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  content: text("content").notNull(),
  createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { mode: "date" })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
});

export const userRelations = relations(users, ({ many }) => ({
  comments: many(comments),
  products: many(products),
}));

export const productRelations = relations(products, ({ many, one }) => ({
  comments: many(comments),
  user: one(users, {
    fields: [products.userId],
    references: [users.id],
  }),
}));

export const commentRelations = relations(comments, ({ one }) => ({
  user: one(users, {
    fields: [comments.userId],
    references: [users.id],
  }),
  product: one(products, {
    fields: [comments.productId],
    references: [products.id],
  }),
}));

export type User = typeof users.$inferSelect;
export type newUser = typeof users.$inferInsert;

export type Product = typeof products.$inferSelect;
export type newProduct = typeof products.$inferInsert;

export type Comment = typeof comments.$inferSelect;
export type newComment = typeof comments.$inferInsert;
