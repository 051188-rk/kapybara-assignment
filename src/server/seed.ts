import { db } from "./db";
import { categories, posts, postsToCategories } from "./db/schema";

async function run() {
  await db.delete(postsToCategories);
  await db.delete(posts);
  await db.delete(categories);

  const [design, research, software] = await db.insert(categories).values([
    { name: "Design", slug: "design", description: "Design topics" },
    { name: "Research", slug: "research", description: "Research notes" },
    { name: "Software", slug: "software", description: "Engineering" },
  ]).returning();

  const demo = [
    { title: "UX review presentations", content: "# UX review\nHow to create compelling presentations...", published: true },
    { title: "Migrating to Linear 101", content: "Linear helps streamline projects...", published: true },
    { title: "Building your API stack", content: "The rise of RESTful APIs has been...", published: true },
    { title: "What is wireframing?", content: "Introduction to wireframing and principles...", published: true },
  ];

  for (const p of demo) {
    const { rows: [row] } = await db.execute<any>(`insert into posts (title, slug, content, published) values ($1, $2, $3, $4) returning *`, [p.title, p.title.toLowerCase().replace(/\s+/g, "-"), p.content, p.published]);
    await db.insert(postsToCategories).values([{ postId: row.id, categoryId: design.id }, { postId: row.id, categoryId: research.id }]);
  }

  console.log("Seeded");
  process.exit(0);
}
run();
