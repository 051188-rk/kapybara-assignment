import { publicProcedure, router } from "../init";
import { z } from "zod";
import { db } from "../../db";
import { posts, postsToCategories } from "../../db/schema";
import { and, asc, desc, eq, ilike, inArray, sql } from "drizzle-orm";
import { slugify } from "@/lib/slug";

const postBase = z.object({
  title: z.string().min(3).max(200),
  content: z.string().min(1),
  published: z.boolean().default(false),
  categoryIds: z.array(z.number().int().positive()).default([]),
});

export const postsRouter = router({
  list: publicProcedure
    .input(z.object({
      q: z.string().optional(),
      categorySlug: z.string().optional(),
      page: z.number().int().min(1).default(1),
      pageSize: z.number().int().min(1).max(24).default(9),
      sort: z.enum(["new", "old"]).default("new"),
      onlyPublished: z.boolean().default(true),
    }))
    .query(async ({ input }) => {
      const { page, pageSize, sort, q, onlyPublished, categorySlug } = input;

      const filters = [
        onlyPublished ? eq(posts.published, true) : undefined,
        q ? ilike(posts.title, `%${q}%`) : undefined,
      ].filter(Boolean) as any[];

      const order = sort === "new" ? desc(posts.createdAt) : asc(posts.createdAt);

      const base = db.select().from(posts).where(filters.length ? and(...filters) : undefined);

      let rows = await base.orderBy(order).limit(pageSize).offset((page - 1) * pageSize);

      if (categorySlug) {
        rows = await db.execute(sql`
          select p.* from posts p
          join posts_to_categories pc on pc.post_id = p.id
          join categories c on c.id = pc.category_id
          where ${onlyPublished ? sql`p.published = true and` : sql``}
                c.slug = ${categorySlug}
          order by ${order === desc(posts.createdAt) ? sql`p.created_at desc` : sql`p.created_at asc`}
          limit ${pageSize} offset ${(page - 1) * pageSize}
        `).then(r => r.rows as typeof rows);
      }

      const total = (await db.execute(sql`
        select count(*)::int as count from posts p
        ${categorySlug ? sql`join posts_to_categories pc on pc.post_id = p.id join categories c on c.id = pc.category_id` : sql``}
        where ${onlyPublished ? sql`p.published = true` : sql`true`}
        ${q ? sql`and p.title ilike ${'%' + q + '%'}` : sql``}
        ${categorySlug ? sql`and c.slug = ${categorySlug}` : sql``}
      `)).rows[0].count as number;

      return { rows, total, page, pageSize };
    }),

  bySlug: publicProcedure.input(z.object({ slug: z.string().min(1) }))
    .query(async ({ input }) => {
      const row = (await db.execute(sql`
        select p.*, json_agg(json_build_object('id', c.id, 'name', c.name, 'slug', c.slug)) as categories
        from posts p
        left join posts_to_categories pc on pc.post_id = p.id
        left join categories c on c.id = pc.category_id
        where p.slug = ${input.slug}
        group by p.id
        limit 1
      `)).rows[0];
      return row ?? null;
    }),

  create: publicProcedure
    .input(postBase)
    .mutation(async ({ input }) => {
      const slug = slugify(input.title);
      const [row] = await db.insert(posts)
        .values({ title: input.title, content: input.content, slug, published: input.published })
        .returning();
      if (input.categoryIds.length) {
        await db.insert(postsToCategories).values(input.categoryIds.map(id => ({ postId: row.id, categoryId: id })));
      }
      return row;
    }),

  update: publicProcedure
    .input(postBase.extend({ id: z.number().int().positive() }))
    .mutation(async ({ input }) => {
      const slug = slugify(input.title);
      const [row] = await db.update(posts)
        .set({ title: input.title, content: input.content, slug, published: input.published, updatedAt: sql`now()` })
        .where(eq(posts.id, input.id)).returning();

      await db.execute(sql`delete from posts_to_categories where post_id = ${input.id}`);
      if (input.categoryIds.length) {
        await db.insert(postsToCategories).values(input.categoryIds.map(id => ({ postId: input.id, categoryId: id })));
      }
      return row;
    }),

  remove: publicProcedure.input(z.object({ id: z.number().int().positive() }))
    .mutation(async ({ input }) => {
      await db.execute(sql`delete from posts where id = ${input.id}`);
      return { ok: true };
    }),

  recent: publicProcedure.query(async () => {
    const rows = await db.select().from(posts).where(eq(posts.published, true)).orderBy(sql`created_at desc`).limit(3);
    return rows;
  }),
});
