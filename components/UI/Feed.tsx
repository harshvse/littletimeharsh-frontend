"use client";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState, useEffect } from "react";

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
  const [checkedItems, setCheckedItems] = useState<
    Record<string | number, boolean>
  >({});

  // Initialize checked items when categories change
  useEffect(() => {
    const initialCheckedItems: Record<string | number, boolean> = {};
    blogFeed.forEach((feed) => {
      initialCheckedItems[feed.id] = false;
    });
    setCheckedItems(initialCheckedItems);
  }, [blogFeed]);

  const handleVisibilityToggle = (id: string | number) => {
    setCheckedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="flex flex-col">
      <div className="grid grid-cols-5 pb-1 font-medium border-b">
        <div className="">/Date</div>
        <div className="col-span-3">/Title</div>
      </div>
      {blogFeed.map((blogFeed) => (
        <div key={blogFeed.id} className="grid grid-cols-5 border-b">
          <div className="grid grid-cols-5 col-span-5 hover:bg-secondary text-xl font uppercase py-4 cursor-pointer">
            <div>{blogFeed.date}</div>
            <div className="col-span-3 ">{blogFeed.title}</div>
            <div className="flex justify-end">
              {!checkedItems[blogFeed.id] ? (
                <ChevronUp
                  onClick={() => handleVisibilityToggle(blogFeed.id)}
                  className="transition-transform duration-200 hover:scale-110"
                />
              ) : (
                <ChevronDown
                  onClick={() => handleVisibilityToggle(blogFeed.id)}
                  className="transition-transform duration-200 hover:scale-110"
                />
              )}
            </div>
          </div>

          {/* Animated details section */}
          <div
            className={`grid transition-all duration-300 ease-in-out col-span-5 ${
              checkedItems[blogFeed.id]
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="overflow-hidden">
              <div className="grid grid-cols-5 col-span-5 p-1">
                <div className="uppercase text-sm">Summary:</div>
                <div className="w-full col-span-3">{blogFeed.summary}</div>
                <div className="my-2">
                  <div className="text-center bg-secondary inline p-1 border">
                    Author: {blogFeed.author}
                  </div>
                </div>
                <div className="grid grid-cols-2 col-span-2 mt-5 mb-2">
                  <div className="uppercase text-sm">Categories:</div>
                  <div className="flex gap-2">
                    {blogFeed.categories.map((category) => (
                      <div>
                        <p className="bg-accent inline py-1/2 px-1">
                          {category}
                        </p>
                      </div>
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
