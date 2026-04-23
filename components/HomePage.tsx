"use client";
import { useMemo, useState } from "react";
import CategoryTable from "./CategoryTable";
import Feed from "./Feed";
import Title from "./UI/Title";
import { CATEGORIES } from "@/lib/constants";
import { BLOG_POSTS_PREVIEW } from "@/lib/blogPostsPreview";

interface Props {
  className?: string;
}

// Create a lookup map for better performance
const CATEGORY_LOOKUP = new Map(
  CATEGORIES.map((cat) => [cat.id.toString(), cat.category_name]),
);

export default function HomePage({ className = "" }: Props) {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const handleSelectionChange = (selected: string[]) => {
    setSelectedCategories(selected);
  };

  // Improved filtering logic with better performance
  const filteredFeed = useMemo(() => {
    if (selectedCategories.length === 0) {
      return BLOG_POSTS_PREVIEW;
    }

    // Create a Set for O(1) lookups
    const selectedCategorySet = new Set(
      selectedCategories.map((id) => parseInt(id, 10)),
    );

    return BLOG_POSTS_PREVIEW.filter((post) =>
      post.categories.some((categoryId) => selectedCategorySet.has(categoryId)),
    );
  }, [selectedCategories]);

  return (
    <div className={className}>
      <div className="col-span-4 text-4xl md:text-7xl mt-6">
        <Title />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 my-10 gap-5">
        <div className="md:col-span-1">
          <CategoryTable
            categories={CATEGORIES}
            onSelectionChange={handleSelectionChange}
          />
        </div>
        <div className="md:col-span-3">
          <Feed blogFeed={filteredFeed} categoryLookup={CATEGORY_LOOKUP} />
        </div>
      </div>
      {/* <div className="w-full h-[18vh]">.</div> */}
    </div>
  );
}
