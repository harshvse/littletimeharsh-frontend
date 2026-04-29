import NavBar from "../components/Navbar";
import Footer from "../components/Footer";
import HomePage from "../components/HomePage";
import { fetchPosts, fetchCategories } from "../lib/api";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [posts, categories] = await Promise.all([
    fetchPosts(),
    fetchCategories(),
  ]);

  return (
    <div className="min-h-screen flex flex-col">
      <div className="px-4 sm:px-8 md:px-12 lg:px-20 flex-1">
        <header>
          <NavBar />
        </header>
        <main>
          <HomePage posts={posts} categories={categories} />
        </main>
      </div>
      <footer className="w-full">
        <Footer />
      </footer>
    </div>
  );
}
