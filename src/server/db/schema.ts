import { pgTable, serial, text, varchar, boolean, timestamp, uniqueIndex, primaryKey, integer } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 120 }).notNull(),
  slug: varchar("slug", { length: 160 }).notNull(),
  description: text("description"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, t => ({
  slugIdx: uniqueIndex("cat_slug_idx").on(t.slug),
}));

export const posts = pgTable("posts", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 200 }).notNull(),
  slug: varchar("slug", { length: 220 }).notNull(),
  content: text("content").notNull(),
  published: boolean("published").default(false).notNull(),
  readingMinutes: integer("reading_minutes").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, t => ({
  slugIdx: uniqueIndex("post_slug_idx").on(t.slug),
}));

export const postsToCategories = pgTable("posts_to_categories", {
  postId: integer("post_id").notNull().references(() => posts.id, { onDelete: "cascade" }),
  categoryId: integer("category_id").notNull().references(() => categories.id, { onDelete: "cascade" }),
}, t => ({
  pk: primaryKey({ columns: [t.postId, t.categoryId] }),
}));

export const categoriesRelations = relations(categories, ({ many }) => ({
  postsToCategories: many(postsToCategories),
}));

export const postsRelations = relations(posts, ({ many }) => ({
  postsToCategories: many(postsToCategories),
}));
