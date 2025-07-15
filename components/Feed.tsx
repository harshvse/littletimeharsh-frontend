"use client";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

type BlogPost = {
  id: number;
  date: string;
  title: string;
  summary: string;
  author: string;
  categories: string[];
};

interface Props {
  className?: string;
  blogFeed: BlogPost[];
}

export default function Feed({ className = "", blogFeed = [] }: Props) {
  const [expandedItems, setExpandedItems] = useState<Set<number>>(new Set());

  const handleVisibilityToggle = (id: number) => {
    const newExpandedItems = new Set(expandedItems);

    if (newExpandedItems.has(id)) {
      newExpandedItems.delete(id);
    } else {
      newExpandedItems.add(id);
    }

    setExpandedItems(newExpandedItems);
  };

  return (
    <div className={`flex flex-col ${className}`}>
      {/* Header */}
      <div className="grid grid-cols-5 pb-1 font-medium border-b">
        <div>/Date</div>
        <div className="col-span-3">/Title</div>
        <div></div>
      </div>

      {/* Blog posts */}
      {blogFeed.map((post) => (
        <div key={post.id} className="border-b">
          {/* Main row - clickable header */}
          <div
            className="grid grid-cols-5 hover:bg-secondary text-lg font-medium uppercase py-4 cursor-pointer items-center"
            onClick={() => handleVisibilityToggle(post.id)}
          >
            <div className="text-sm">{post.date}</div>
            <div className="col-span-3 pr-4">{post.title}</div>
            <div className="flex justify-end">
              {expandedItems.has(post.id) ? (
                <ChevronUp className="transition-transform duration-200 hover:scale-110" />
              ) : (
                <ChevronDown className="transition-transform duration-200 hover:scale-110" />
              )}
            </div>
          </div>

          {/* Animated details section */}
          <div
            className={`transition-all duration-300 ease-in-out overflow-hidden ${
              expandedItems.has(post.id)
                ? "max-h-96 opacity-100"
                : "max-h-0 opacity-0"
            }`}
          >
            <div className="p-4 bg-secondary">
              {/* Summary */}
              <div className="mb-4">
                <div className="uppercase text-sm font-medium mb-2">
                  Summary:
                </div>
                <div className="text-sm leading-relaxed">{post.summary}</div>
              </div>

              {/* Author and Categories row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Author */}
                <div>
                  <div className="uppercase text-sm font-medium mb-2">
                    Author:
                  </div>
                  <div className="inline-block bg-primary text-secondary px-2 py-1 rounded text-sm">
                    {post.author}
                  </div>
                </div>

                {/* Categories */}
                <div>
                  <div className="uppercase text-sm font-medium mb-2">
                    Categories:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {post.categories.map((category, index) => (
                      <span
                        key={`${post.id}-${category}-${index}`}
                        className="bg-primary text-secondary px-2 py-1 rounded text-sm"
                      >
                        {category}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
