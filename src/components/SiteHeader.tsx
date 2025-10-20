"use client";
import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="border-b bg-background">
      <div className="container mx-auto px-4 py-4 flex items-center gap-6">
        <Link href="/" className="font-semibold">Blog</Link>
        <nav className="flex gap-4 text-sm text-muted-foreground">
          <Link href="/blog">Blog</Link>
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/categories">Categories</Link>
        </nav>
      </div>
    </header>
  );
}
