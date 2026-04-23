"use client";
import { ChevronDown, ChevronUp, ExternalLink } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

type BlogPost = {
  id: number;
  date: string;
  title: string;
  summary: string;
  author: string;
  categories: number[];
};

interface Props {
  className?: string;
  blogFeed: BlogPost[];
  categoryLookup?: Map<string, string>;
}

export default function Feed({
  className = "",
  blogFeed = [],
  categoryLookup,
}: Props) {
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
      <div className="hidden md:grid grid-cols-5 pb-1 font-medium border-b">
        <div>/Date</div>
        <div className="col-span-3">/Title</div>
        <div></div>
      </div>

      {/* Blog posts */}
      {blogFeed.map((post) => (
        <div key={post.id} className="border-b">
          {/* Main row - clickable header */}
          <div
            className="flex md:grid md:grid-cols-5 hover:bg-secondary py-4 cursor-pointer items-start md:items-center"
            onClick={() => handleVisibilityToggle(post.id)}
          >
            {/* Mobile View */}
            <div className="md:hidden flex items-start justify-between gap-3 w-full">
              <div className="flex-1 min-w-0">
                <div className="text-xs text-gray-500 mb-1">{post.date}</div>
                <div className="text-sm font-medium uppercase break-words">
                  {post.title}
                </div>
              </div>
              <div className="flex items-center gap-1 flex-shrink-0">
                <Link
                  href={`/blog/${post.id}`}
                  onClick={(e) => e.stopPropagation()}
                  className="p-2 hover:bg-primary hover:text-secondary rounded transition-colors"
                  title="Open post"
                >
                  <ExternalLink className="w-4 h-4" />
                </Link>
                {expandedItems.has(post.id) ? (
                  <ChevronUp className="transition-transform duration-200 hover:scale-110" />
                ) : (
                  <ChevronDown className="transition-transform duration-200 hover:scale-110" />
                )}
              </div>
            </div>

            {/* Desktop View */}
            <div className="hidden md:contents">
              <div className="text-sm">{post.date}</div>
              <div className="col-span-3 pr-4 text-lg font-medium uppercase">
                {post.title}
              </div>
              <div className="flex justify-end items-center gap-2">
                <Link
                  href={`/blog/${post.id}`}
                  onClick={(e) => e.stopPropagation()}
                  className="p-2 hover:bg-primary hover:text-secondary rounded transition-colors"
                  title="Open post"
                >
                  <ExternalLink className="w-5 h-5" />
                </Link>
                {expandedItems.has(post.id) ? (
                  <ChevronUp className="transition-transform duration-200 hover:scale-110" />
                ) : (
                  <ChevronDown className="transition-transform duration-200 hover:scale-110" />
                )}
              </div>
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
                    {post.categories.map((categoryId, index) => (
                      <span
                        key={`${post.id}-${categoryId}-${index}`}
                        className="bg-primary text-secondary px-2 py-1 rounded text-sm"
                      >
                        {categoryLookup?.get(categoryId.toString()) ||
                          `Category ${categoryId}`}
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
