import HeroRecent from "./components/HeroRecent";
import BlogGrid from "../blog/components/BlogGrid";

export default function LandingPage() {
  return (
    <div className="space-y-12">
      <HeroRecent />
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">All blog posts</h2>
        <BlogGrid initialPage={1} showFilters />
      </section>
    </div>
  );
}
