"use client";
import { api } from "@/app/providers";
import BlogCard from "@/components/BlogCard";

export default function HeroRecent() {
  const { data } = api.posts.recent.useQuery();
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Recent blog posts</h1>
      <div className="grid gap-6 md:grid-cols-3">
        {data?.map((p) => <BlogCard key={p.id} post={p} variant="hero" />)}
      </div>
    </section>
  );
}
