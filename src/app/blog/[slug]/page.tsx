import { api } from "@/app/providers";
import MarkdownRenderer from "@/components/MarkdownRenderer";

export default async function PostDetail({ params }: { params: { slug: string } }) {
  // Use server-side fetch: call tRPC via direct db if desired; for simplicity, render client-side:
  return (
    <div className="prose dark:prose-invert max-w-none">
      {/* Client component for data fetch to keep SSR simple */}
      <MarkdownRenderer slug={params.slug} />
    </div>
  );
}
