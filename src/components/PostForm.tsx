"use client";
import { api } from "@/app/providers";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

export default function PostForm({ post }: { post?: any }) {
  const r = useRouter();
  const [title, setTitle] = useState(post?.title ?? "");
  const [content, setContent] = useState(post?.content ?? "");
  const [published, setPublished] = useState<boolean>(post?.published ?? false);
  const [categoryIds, setCategoryIds] = useState<number[]>(post?.categories?.map((c: any) => c.id) ?? []);

  const { data: cats } = api.categories.list.useQuery();
  const utils = api.useUtils();
  const create = api.posts.create.useMutation({
    onSuccess: async () => { await utils.posts.list.invalidate(); r.push("/dashboard"); },
  });
  const update = api.posts.update.useMutation({
    onSuccess: async () => { await utils.posts.list.invalidate(); r.push("/dashboard"); },
  });

  const onSubmit = () => {
    const payload = { title, content, published, categoryIds };
    post ? update.mutate({ id: post.id, ...payload }) : create.mutate(payload);
  };

  return (
    <div className="space-y-4">
      <Input placeholder="Post title" value={title} onChange={(e) => setTitle(e.target.value)} />
      <Textarea rows={14} placeholder="Write Markdown content..." value={content} onChange={(e) => setContent(e.target.value)} />
      <div className="flex gap-3 items-center">
        <Checkbox checked={published} onCheckedChange={(v) => setPublished(Boolean(v))} /> <span>Published</span>
      </div>
      <div className="flex flex-wrap gap-3">
        {cats?.map(c => (
          <label key={c.id} className="flex items-center gap-2 text-sm">
            <Checkbox checked={categoryIds.includes(c.id)} onCheckedChange={(v) => {
              const on = Boolean(v);
              setCategoryIds(on ? [...categoryIds, c.id] : categoryIds.filter(id => id !== c.id));
            }} />
            {c.name}
          </label>
        ))}
      </div>
      <Button onClick={onSubmit}>{post ? "Update" : "Create"} post</Button>
    </div>
  );
}
