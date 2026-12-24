import { text, timestamp, pgTable, uuid } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

export const users = pgTable("users", {
  email: text("email").notNull().unique(),
  id: text("id").primaryKey().unique().notNull(),
  name: text("name").notNull(),
  imgUrl: text("img_Url").notNull(),
});

export const products = pgTable("products", {
  title: text("title").notNull(),
  description: text("description").notNull(),
  imgUrl: text("img_url").notNull(),
  userId: text("userId")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  id: uuid("id").notNull().primaryKey(),
  createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { mode: "date" }).notNull().defaultNow(),
});

export const comments = pgTable("comments", {
  content: text("content").notNull(),
  id: uuid("id").notNull().primaryKey(),
  productId: text("productId")
    .notNull()
    .references(() => products.id, { onDelete: "cascade" }),
  userId: text("userId")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
});

export const userRelations = relations(users, ({ many }) => ({
  products: many(products),
  comments: many(comments),
}));

export const productRelations = relations(products, ({ one, many }) => ({
  comments: many(comments),
  user: one(users, { fields: [products.id], references: [users.id] }),
}));

export const commentRelations = relations(comments, ({ one }) => ({
  product: one(products, {
    fields: [comments.productId],
    references: [products.id],
  }),
  user: one(users, { fields: [comments.userId], references: [users.id] }),
}));
