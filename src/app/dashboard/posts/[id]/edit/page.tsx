"use client";
import PostForm from "@/components/PostForm";
import { api } from "@/app/providers";
import { useParams } from "next/navigation";

export default function EditPostPage() {
  const params = useParams<{ id: string }>();
  const id = Number(params.id);
  const { data } = api.posts.list.useQuery({ page: 1, pageSize: 1, onlyPublished: false, sort: "new", q: undefined });
  // In real app, add a posts.byId procedure; kept minimal here.
  return data?.rows?.length ? <PostForm post={data.rows.find(p => p.id === id)} /> : null;
}
