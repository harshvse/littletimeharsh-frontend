"use client";
import { useMemo, useState } from "react";
import CategoryTable from "./CategoryTable";
import Feed from "./Feed";
import Title from "./UI/Title";

interface Props {
  className?: string;
}

// Move data outside component to prevent recreating on every render
const CATEGORIES = [
  { id: 1, category_name: "Databricks" },
  { id: 2, category_name: "Rust" },
  { id: 3, category_name: "C++" },
  { id: 4, category_name: "GoLang" },
  { id: 5, category_name: "Python" },
  { id: 6, category_name: "CI/CD" },
];

const BLOG_POSTS = [
  {
    id: 1,
    date: "2025.7.10",
    title: "Databricks asset bundle based MLOps Platform",
    summary:
      "Workflow patterns provide repeatable solutions to common developer problems. This pattern helps automate creating early fraud alerts when streamlining refunds.",
    author: "Harsh Verma",
    categories: ["Databricks", "CI/CD"],
  },
  {
    id: 2,
    date: "2025.8.13",
    title: "Mini Redis in golang using tokio",
    summary:
      "Building a lightweight Redis implementation in Go using async patterns. This explores concurrent programming and network protocols.",
    author: "Harsh Verma",
    categories: ["Rust", "GoLang"],
  },
  {
    id: 3,
    date: "2025.7.15",
    title: "Advanced C++ Memory Management",
    summary:
      "Deep dive into modern C++ memory management techniques including smart pointers, RAII, and memory pools for high-performance applications.",
    author: "Sarah Johnson",
    categories: ["C++"],
  },
  {
    id: 4,
    date: "2025.7.20",
    title: "Python Data Pipeline Optimization",
    summary:
      "Optimizing data processing pipelines in Python using pandas, numpy, and multiprocessing for large-scale data analysis.",
    author: "Mike Chen",
    categories: ["Python", "Databricks"],
  },
  {
    id: 5,
    date: "2025.7.25",
    title: "Rust Web Services with Tokio",
    summary:
      "Building high-performance web services in Rust using the Tokio async runtime and exploring zero-cost abstractions.",
    author: "Alex Rodriguez",
    categories: ["Rust"],
  },
  {
    id: 6,
    date: "2025.8.01",
    title: "Go Microservices Architecture",
    summary:
      "Designing scalable microservices architecture in Go with proper error handling, logging, and service discovery patterns.",
    author: "Jennifer Liu",
    categories: ["GoLang", "CI/CD"],
  },
  {
    id: 7,
    date: "2025.8.05",
    title: "CI/CD Best Practices for Data Teams",
    summary:
      "Implementing robust CI/CD pipelines for data science projects with automated testing, deployment, and monitoring.",
    author: "David Kim",
    categories: ["CI/CD", "Python"],
  },
  {
    id: 8,
    date: "2025.8.10",
    title: "Cross-Platform Development with C++",
    summary:
      "Building cross-platform applications in C++ using modern tooling and libraries for Windows, macOS, and Linux deployment.",
    author: "Emma Watson",
    categories: ["C++", "CI/CD"],
  },
];

// Create a lookup map for better performance
const CATEGORY_LOOKUP = new Map(
  CATEGORIES.map((cat) => [cat.id.toString(), cat.category_name])
);

export default function HomePage({ className = "" }: Props) {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const handleSelectionChange = (selected: string[]) => {
    setSelectedCategories(selected);
  };

  // Improved filtering logic with better performance
  const filteredFeed = useMemo(() => {
    if (selectedCategories.length === 0) {
      return BLOG_POSTS;
    }

    // Get the selected category names using the lookup map
    const selectedCategoryNames = selectedCategories
      .map((id) => CATEGORY_LOOKUP.get(id))
      .filter(Boolean) as string[];

    if (selectedCategoryNames.length === 0) {
      return BLOG_POSTS;
    }

    // Create a Set for O(1) lookups
    const selectedCategorySet = new Set(
      selectedCategoryNames.map((name) => name.toLowerCase())
    );

    return BLOG_POSTS.filter((post) =>
      post.categories.some((category) =>
        selectedCategorySet.has(category.toLowerCase())
      )
    );
  }, [selectedCategories]);

  return (
    <div className={className}>
      <div className="col-span-4 text-7xl mt-6">
        <Title />
      </div>
      <div className="grid grid-cols-4 my-10 gap-5">
        <div className="col-span-1">
          <CategoryTable
            categories={CATEGORIES}
            onSelectionChange={handleSelectionChange}
          />
        </div>
        <div className="col-span-3">
          <Feed blogFeed={filteredFeed} />
        </div>
      </div>
      {/* <div className="w-full h-[18vh]">.</div> */}
    </div>
  );
}
