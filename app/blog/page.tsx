import BlogFeed from "@/components/BlogFeed";
import Newsletter from "@/components/Newsletter";

export default function BlogPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
      <BlogFeed />
      <Newsletter />
    </div>
  );
}
