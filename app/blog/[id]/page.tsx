import BlogArticle from "@/components/BlogArticle";
import { BLOG_POSTS_DETAIL } from "@/lib/blogData";
import { CATEGORIES } from "@/lib/constants";

// Create category lookup map
const CATEGORY_LOOKUP = new Map(
  CATEGORIES.map((cat) => [cat.id.toString(), cat.category_name]),
);

interface PageProps {
  params: {
    id: string;
  };
}

export async function generateStaticParams() {
  return (
    BLOG_POSTS_DETAIL &&
    Object.values(BLOG_POSTS_DETAIL).map((post) => ({
      id: post.id.toString(),
    }))
  );
}

export default function BlogPage({ params }: PageProps) {
  const post = BLOG_POSTS_DETAIL[parseInt(params.id)];

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-2xl">Article not found</h1>
      </div>
    );
  }

  return (
    <BlogArticle
      id={post.id}
      title={post.title}
      date={post.date}
      author={post.author}
      categories={post.categories}
      summary={post.summary}
      content={post.content}
      categoryLookup={CATEGORY_LOOKUP}
    />
  );
}
