"use client";
import { api } from "@/app/providers";
import { mdToHtml } from "@/lib/markdown";
import { format } from "date-fns";

export default function MarkdownRenderer({ slug }: { slug: string }) {
  const { data } = api.posts.bySlug.useQuery({ slug });
  if (!data) return <div className="text-muted-foreground">Post not found</div>;
  return (
    <article className="space-y-4">
      <h1 className="text-3xl font-bold">{data.title}</h1>
      <div className="text-sm text-muted-foreground">{format(new Date(data.createdAt), "dd MMM yyyy")}</div>
      <div dangerouslySetInnerHTML={{ __html: mdToHtml(data.content) }} />
      <div className="flex gap-2">
        {(data.categories ?? []).map((c: any) => <span key={c.id} className="text-xs bg-muted rounded px-2 py-1">{c.name}</span>)}
      </div>
    </article>
  );
}
