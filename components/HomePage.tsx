"use client";
import { useMemo, useState } from "react";
import CategoryTable from "./CategoryTable";
import Feed from "./Feed";
import Title from "./UI/Title";
import { Post, Category } from "@/lib/api";

interface Props {
  posts: Post[];
  categories: Category[];
  className?: string;
}

export default function HomePage({ posts, categories, className = "" }: Props) {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  // Build lookup map from API categories
  const categoryLookup = useMemo(
    () => new Map(categories.map((c) => [c.id.toString(), c.category_name])),
    [categories],
  );

  const filteredFeed = useMemo(() => {
    if (selectedCategories.length === 0) return posts;
    const selected = new Set(selectedCategories.map((id) => parseInt(id, 10)));
    return posts.filter((p) => p.categories.some((cId) => selected.has(cId)));
  }, [posts, selectedCategories]);

  return (
    <div className={className}>
      <div className="col-span-4 text-4xl md:text-7xl mt-6">
        <Title count={posts.length} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 my-10 gap-5">
        <div className="md:col-span-1">
          <CategoryTable
            categories={categories}
            onSelectionChange={setSelectedCategories}
          />
        </div>
        <div className="md:col-span-3">
          <Feed blogFeed={filteredFeed} categoryLookup={categoryLookup} />
        </div>
      </div>
    </div>
  );
}
