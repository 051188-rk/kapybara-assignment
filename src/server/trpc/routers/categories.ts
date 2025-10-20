import { publicProcedure, router } from "../init";
import { z } from "zod";
import { db } from "../../db";
import { categories } from "../../db/schema";
import { asc, desc, eq, ilike, sql } from "drizzle-orm";
import { slugify } from "@/lib/slug";

export const categoriesRouter = router({
  list: publicProcedure.input(z.object({ q: z.string().optional() }).optional())
    .query(async ({ input }) => {
      const q = input?.q;
      const rows = q
        ? await db.select().from(categories).where(ilike(categories.name, `%${q}%`)).orderBy(asc(categories.name))
        : await db.select().from(categories).orderBy(asc(categories.name));
      return rows;
    }),

  create: publicProcedure.input(z.object({
    name: z.string().min(2).max(120),
    description: z.string().optional(),
  })).mutation(async ({ input }) => {
    const [row] = await db.insert(categories).values({
      name: input.name,
      slug: slugify(input.name),
      description: input.description ?? null,
    }).returning();
    return row;
  }),

  update: publicProcedure.input(z.object({
    id: z.number().int().positive(),
    name: z.string().min(2).max(120),
    description: z.string().optional(),
  })).mutation(async ({ input }) => {
    const [row] = await db.update(categories).set({
      name: input.name,
      slug: slugify(input.name),
      description: input.description ?? null,
      updatedAt: sql`now()`,
    }).where(eq(categories.id, input.id)).returning();
    return row;
  }),

  remove: publicProcedure.input(z.object({ id: z.number().int().positive() }))
    .mutation(async ({ input }) => {
      await db.execute(sql`delete from categories where id = ${input.id}`);
      return { ok: true };
    }),
});
