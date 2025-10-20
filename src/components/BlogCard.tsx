import Link from "next/link";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { format } from "date-fns";

export default function BlogCard({ post, variant }: { post: any; variant?: "hero" | "default" }) {
  return (
    <Link href={`/blog/${post.slug}`}>
      <Card className={variant === "hero" ? "h-60" : "h-56"}>
        <CardHeader className="pb-2">
          <h3 className="font-semibold line-clamp-2">{post.title}</h3>
          <div className="text-xs text-muted-foreground">{format(new Date(post.createdAt), "dd MMM yyyy")}</div>
        </CardHeader>
        <CardContent>
          <div className="text-sm text-muted-foreground line-clamp-3">{post.content.replace(/[#*_>`\-]/g, "").slice(0, 160)}...</div>
        </CardContent>
      </Card>
    </Link>
  );
}
