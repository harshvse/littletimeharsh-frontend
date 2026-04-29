import BlogArticle from "@/components/BlogArticle";
import NavBar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { fetchPost, fetchCategories } from "@/lib/api";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function BlogPage({ params }: PageProps) {
  const { id } = await params;
  const [post, categories] = await Promise.all([
    fetchPost(parseInt(id)),
    fetchCategories(),
  ]);

  const categoryLookup = new Map(
    categories.map((c) => [c.id.toString(), c.category_name]),
  );

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col">
        <div className="px-4 sm:px-8 md:px-12 lg:px-20 flex-1">
          <header>
            <NavBar />
          </header>
          <main className="flex items-center justify-center py-20">
            <h1 className="text-2xl uppercase">Article not found</h1>
          </main>
        </div>
        <footer className="w-full">
          <Footer />
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <div className="px-4 sm:px-8 md:px-12 lg:px-20 flex-1">
        <header>
          <NavBar />
        </header>
        <main>
          <BlogArticle
            id={post.id}
            title={post.title}
            date={post.date}
            author={post.author}
            categories={post.categories}
            summary={post.summary}
            content={post.content}
            categoryLookup={categoryLookup}
          />
        </main>
      </div>
      <footer className="w-full">
        <Footer />
      </footer>
    </div>
  );
}
