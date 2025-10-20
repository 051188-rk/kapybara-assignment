"use client";
import Link from "next/link";
import { api } from "@/app/providers";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  const { data } = api.posts.list.useQuery({ page: 1, pageSize: 50, onlyPublished: false, sort: "new" });
  const utils = api.useUtils();
  const remove = api.posts.remove.useMutation({ onSuccess: () => utils.posts.list.invalidate() });

  return (
    <div className="space-y-4">
      <div className="flex justify-between">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <Link href="/dashboard/posts/new"><Button>New Post</Button></Link>
      </div>
      <div className="divide-y">
        {data?.rows.map(p => (
          <div key={p.id} className="py-3 flex items-center justify-between">
            <div className="space-x-2">
              <span className="font-medium">{p.title}</span>
              <span className="text-xs text-muted-foreground">{p.published ? "Published" : "Draft"}</span>
            </div>
            <div className="flex gap-2">
              <Link href={`/dashboard/posts/${p.id}/edit`}><Button variant="outline">Edit</Button></Link>
              <Button variant="destructive" onClick={() => remove.mutate({ id: p.id })}>Delete</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
