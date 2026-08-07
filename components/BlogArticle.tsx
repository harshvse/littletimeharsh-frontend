"use client";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";

interface BlogArticleProps {
  id: number;
  title: string;
  date: string;
  author: string;
  categories: number[];
  summary: string;
  content: string;
  categoryLookup?: Map<string, string>;
}

export default function BlogArticle({
  id,
  title,
  date,
  author,
  categories,
  summary,
  content,
  categoryLookup,
}: BlogArticleProps) {
  return (
    <div className="py-6 md:py-10">
      {/* Back link + date row */}
      <div className="flex items-center justify-between mb-8 border-b pb-4">
        <Link
          href="/"
          className="flex items-center gap-1 text-sm uppercase font-semibold hover:opacity-60 transition-opacity"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>/Back</span>
        </Link>
        <div className="text-xs text-gray-500 uppercase">{date}</div>
      </div>

      {/* Article header */}
      <div className="max-w-3xl mb-8 md:mb-12">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-tight uppercase tracking-tight">
          {title}
        </h1>

        {/* Summary */}
        <p className="text-sm md:text-base text-gray-600 mb-6 leading-relaxed">
          {summary}
        </p>

        {/* Meta: author + categories */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 py-5 border-t border-b">
          {/* Author */}
          <div>
            <div className="uppercase text-xs font-medium text-gray-500 mb-2">
              Author
            </div>
            <div className="bg-primary text-secondary px-3 py-1 text-sm font-semibold w-fit">
              {author}
            </div>
          </div>

          {/* Categories */}
          <div>
            <div className="uppercase text-xs font-medium text-gray-500 mb-2">
              Categories
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((categoryId) => (
                <span
                  key={categoryId}
                  className="bg-accent text-primary px-3 py-1 text-sm font-semibold"
                >
                  {categoryLookup?.get(categoryId.toString()) ||
                    `Category ${categoryId}`}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Markdown content */}
      <article className="max-w-3xl prose prose-sm md:prose-base prose-headings:font-bold prose-headings:uppercase prose-headings:tracking-tight max-w-none">
        <ReactMarkdown
          rehypePlugins={[[rehypeHighlight, { detect: true }]]}
          components={{
            h1: ({ ...props }: any) => (
              <h1
                className="text-3xl md:text-4xl font-bold mt-8 mb-4 uppercase tracking-tight"
                {...props}
              />
            ),
            h2: ({ ...props }: any) => (
              <h2
                className="text-2xl md:text-3xl font-bold mt-8 mb-4 uppercase tracking-tight border-b pb-2"
                {...props}
              />
            ),
            h3: ({ ...props }: any) => (
              <h3
                className="text-xl md:text-2xl font-bold mt-6 mb-3 uppercase"
                {...props}
              />
            ),
            p: ({ ...props }: any) => (
              <p className="mb-4 leading-7 text-gray-700 text-sm md:text-base" {...props} />
            ),
            ul: ({ ...props }: any) => (
              <ul className="list-disc list-inside mb-4 ml-4 text-sm md:text-base" {...props} />
            ),
            ol: ({ ...props }: any) => (
              <ol className="list-decimal list-inside mb-4 ml-4 text-sm md:text-base" {...props} />
            ),
            li: ({ ...props }: any) => (
              <li className="mb-2 text-gray-700 text-sm md:text-base" {...props} />
            ),
            code: ({ className, ...props }: any) => {
              const isBlock = /language-|hljs/.test(className ?? "");
              return isBlock ? (
                <code
                  className={`${className ?? ""} font-mono text-xs md:text-sm`}
                  {...props}
                />
              ) : (
                <code
                  className="bg-accent text-primary px-2 py-0.5 text-sm font-mono"
                  {...props}
                />
              );
            },
            pre: ({ ...props }: any) => (
              <pre className="my-4 overflow-x-auto rounded-md" {...props} />
            ),
            blockquote: ({ ...props }: any) => (
              <blockquote
                className="border-l-4 border-primary pl-4 my-4 italic text-gray-600 text-sm md:text-base"
                {...props}
              />
            ),
            a: ({ ...props }: any) => (
              <a
                className="text-primary underline hover:opacity-60 transition-opacity"
                {...props}
              />
            ),
          }}
        >
          {content}
        </ReactMarkdown>
      </article>

      {/* Bottom back link */}
      <div className="mt-12 md:mt-16 pt-6 border-t max-w-3xl">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm uppercase font-semibold hover:opacity-60 transition-opacity"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>/Back to articles</span>
        </Link>
      </div>
    </div>
  );
}
