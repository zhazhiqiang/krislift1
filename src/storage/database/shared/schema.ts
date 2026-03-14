import { pgTable, serial, varchar, text, timestamp, boolean, integer, jsonb, index } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { createSchemaFactory } from "drizzle-zod";
import { z } from "zod";

// 系统健康检查表（Supabase 内置，禁止删除）
export const healthCheck = pgTable("health_check", {
  id: serial().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow(),
});

// 产品表
export const products = pgTable(
  "products",
  {
    id: serial().notNull(),
    name: varchar("name", { length: 200 }).notNull(),
    category: varchar("category", { length: 50 }).notNull(), // handle（手柄）, accelerator（加速器）
    description: text("description"),
    features: jsonb("features").$type<string[]>(),
    images: jsonb("images").$type<string[]>(),
    specifications: jsonb("specifications").$type<Record<string, string>>(),
    isActive: boolean("is_active").default(true).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }),
  },
  (table) => [
    index("products_category_idx").on(table.category),
    index("products_is_active_idx").on(table.isActive),
  ]
);

// 新闻表
export const news = pgTable(
  "news",
  {
    id: serial().notNull(),
    title: varchar("title", { length: 300 }).notNull(),
    content: text("content").notNull(),
    summary: text("summary"),
    category: varchar("category", { length: 50 }).notNull(), // company（公司新闻）, industry（行业新闻）
    coverImage: varchar("cover_image", { length: 500 }),
    source: varchar("source", { length: 100 }), // 新闻来源
    sourceUrl: varchar("source_url", { length: 500 }), // 原文链接
    publishDate: timestamp("publish_date", { withTimezone: true }),
    isPublished: boolean("is_published").default(false).notNull(),
    viewCount: integer("view_count").default(0).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }),
  },
  (table) => [
    index("news_category_idx").on(table.category),
    index("news_is_published_idx").on(table.isPublished),
    index("news_publish_date_idx").on(table.publishDate),
  ]
);

// 网站设置表
export const siteSettings = pgTable(
  "site_settings",
  {
    id: serial().notNull(),
    key: varchar("key", { length: 100 }).notNull().unique(),
    value: jsonb("value").$type<Record<string, unknown>>(),
    description: text("description"),
    updatedAt: timestamp("updated_at", { withTimezone: true }),
  },
  (table) => [
    index("site_settings_key_idx").on(table.key),
  ]
);

// 联系我们消息表
export const contactMessages = pgTable(
  "contact_messages",
  {
    id: serial().notNull(),
    name: varchar("name", { length: 100 }).notNull(),
    email: varchar("email", { length: 200 }),
    phone: varchar("phone", { length: 50 }),
    company: varchar("company", { length: 200 }),
    message: text("message").notNull(),
    isRead: boolean("is_read").default(false).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("contact_messages_is_read_idx").on(table.isRead),
    index("contact_messages_created_at_idx").on(table.createdAt),
  ]
);

// 管理员用户表
export const adminUsers = pgTable(
  "admin_users",
  {
    id: serial().notNull(),
    username: varchar("username", { length: 50 }).notNull().unique(),
    passwordHash: varchar("password_hash", { length: 255 }).notNull(),
    email: varchar("email", { length: 200 }).notNull().unique(),
    role: varchar("role", { length: 20 }).default("admin").notNull(), // admin, super_admin
    lastLogin: timestamp("last_login", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }),
  },
  (table) => [
    index("admin_users_username_idx").on(table.username),
    index("admin_users_email_idx").on(table.email),
  ]
);

// 新闻采集关键词表
export const newsKeywords = pgTable(
  "news_keywords",
  {
    id: serial().notNull(),
    keyword: varchar("keyword", { length: 100 }).notNull(),
    isActive: boolean("is_active").default(true).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("news_keywords_is_active_idx").on(table.isActive),
  ]
);

// Zod schemas for validation
const { createInsertSchema: createCoercedInsertSchema } = createSchemaFactory({
  coerce: { date: true },
});

// Product schemas
export const insertProductSchema = createCoercedInsertSchema(products).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const updateProductSchema = createCoercedInsertSchema(products)
  .omit({
    id: true,
    createdAt: true,
  })
  .partial();

// News schemas
export const insertNewsSchema = createCoercedInsertSchema(news).omit({
  id: true,
  viewCount: true,
  createdAt: true,
  updatedAt: true,
});

export const updateNewsSchema = createCoercedInsertSchema(news)
  .omit({
    id: true,
    createdAt: true,
  })
  .partial();

// Contact message schemas
export const insertContactMessageSchema = createCoercedInsertSchema(contactMessages).omit({
  id: true,
  isRead: true,
  createdAt: true,
});

// Admin user schemas
export const insertAdminUserSchema = createCoercedInsertSchema(adminUsers).omit({
  id: true,
  lastLogin: true,
  createdAt: true,
  updatedAt: true,
});

// News keyword schemas
export const insertNewsKeywordSchema = createCoercedInsertSchema(newsKeywords).omit({
  id: true,
  createdAt: true,
});

// TypeScript types
export type Product = typeof products.$inferSelect;
export type InsertProduct = z.infer<typeof insertProductSchema>;
export type UpdateProduct = z.infer<typeof updateProductSchema>;

export type News = typeof news.$inferSelect;
export type InsertNews = z.infer<typeof insertNewsSchema>;
export type UpdateNews = z.infer<typeof updateNewsSchema>;

export type SiteSetting = typeof siteSettings.$inferSelect;

export type ContactMessage = typeof contactMessages.$inferSelect;
export type InsertContactMessage = z.infer<typeof insertContactMessageSchema>;

export type AdminUser = typeof adminUsers.$inferSelect;
export type InsertAdminUser = z.infer<typeof insertAdminUserSchema>;

export type NewsKeyword = typeof newsKeywords.$inferSelect;
export type InsertNewsKeyword = z.infer<typeof insertNewsKeywordSchema>;
