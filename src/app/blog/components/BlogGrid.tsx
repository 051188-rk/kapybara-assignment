"use client";
import { api } from "@/app/providers";
import BlogCard from "@/components/BlogCard";
import Pagination from "@/components/Pagination";
import { useCategoryFilter } from "@/state/useCategoryFilter";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export default function BlogGrid({ initialPage = 1, showFilters = false }: { initialPage?: number; showFilters?: boolean }) {
  const [page, setPage] = useState(initialPage);
  const [q, setQ] = useState("");
  const { activeCategorySlug, setCategory } = useCategoryFilter();
  const { data, isLoading } = api.posts.list.useQuery({ page, q, categorySlug: activeCategorySlug ?? undefined, pageSize: 9, sort: "new", onlyPublished: true });

  const { data: cats } = api.categories.list.useQuery();

  return (
    <div className="space-y-4">
      {showFilters && (
        <div className="flex flex-wrap items-center gap-2">
          <Input placeholder="Search posts..." value={q} onChange={(e) => { setPage(1); setQ(e.target.value); }} className="max-w-xs" />
          <div className="flex flex-wrap gap-2">
            <Badge variant={activeCategorySlug === null ? "default" : "outline"} onClick={() => { setCategory(null); setPage(1); }} className="cursor-pointer">All</Badge>
            {cats?.map(c => (
              <Badge key={c.id} variant={activeCategorySlug === c.slug ? "default" : "outline"} onClick={() => { setCategory(c.slug); setPage(1); }} className="cursor-pointer">
                {c.name}
              </Badge>
            ))}
          </div>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-3">
        {isLoading ? Array.from({ length: 6 }).map((_,i) => <div key={i} className="h-48 rounded-md bg-muted animate-pulse" />)
          : data?.rows.map(p => <BlogCard key={p.id} post={p} />)}
      </div>

      <Pagination
        page={data?.page ?? 1}
        total={data?.total ?? 0}
        pageSize={data?.pageSize ?? 9}
        onPageChange={setPage}
      />
    </div>
  );
}
