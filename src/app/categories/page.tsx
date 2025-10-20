"use client";
import CategoryForm from "@/components/CategoryForm";
import { api } from "@/app/providers";

export default function CategoriesPage() {
  const { data } = api.categories.list.useQuery();
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Categories</h1>
      <CategoryForm />
      <ul className="list-disc pl-6">
        {data?.map(c => <li key={c.id}>{c.name} — {c.slug}</li>)}
      </ul>
    </div>
  );
}
