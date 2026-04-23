"use client";
import { useState } from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import ReactMarkdown from "react-markdown";
import Title from "./UI/Title";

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
    <div className="min-h-screen bg-primary text-secondary">
      {/* Navigation */}
      <nav className="border-b border-secondary p-4 md:p-6">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 hover:opacity-70 transition-opacity"
          >
            <ChevronLeft className="w-5 h-5" />
            <span className="text-sm md:text-base">/Back</span>
          </Link>
          <div className="text-xs md:text-sm text-gray-400">{date}</div>
        </div>
      </nav>

      {/* Main content */}
      <div className="max-w-4xl mx-auto px-4 md:px-6 py-8 md:py-12">
        {/* Header section */}
        <div className="mb-8 md:mb-12">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
            {title}
          </h1>

          {/* Summary */}
          <p className="text-base md:text-lg text-gray-300 mb-6 leading-relaxed">
            {summary}
          </p>

          {/* Meta information */}
          <div className="flex flex-col md:flex-row md:items-center md:gap-8 gap-4 py-6 border-t border-secondary">
            {/* Author */}
            <div>
              <div className="uppercase text-xs font-medium text-gray-500 mb-2">
                Author
              </div>
              <div className="bg-secondary text-primary px-3 py-1 rounded text-sm font-medium w-fit">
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
                    className="bg-secondary text-primary px-3 py-1 rounded text-sm font-medium"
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
        <article className="prose prose-invert max-w-none">
          <ReactMarkdown
            components={{
              h1: ({ ...props }: any) => (
                <h1
                  className="text-4xl font-bold mt-8 mb-4 text-secondary"
                  {...props}
                />
              ),
              h2: ({ ...props }: any) => (
                <h2
                  className="text-3xl font-bold mt-8 mb-4 text-secondary"
                  {...props}
                />
              ),
              h3: ({ ...props }: any) => (
                <h3
                  className="text-2xl font-bold mt-6 mb-3 text-secondary"
                  {...props}
                />
              ),
              p: ({ ...props }: any) => (
                <p className="mb-4 leading-7 text-gray-300" {...props} />
              ),
              ul: ({ ...props }: any) => (
                <ul className="list-disc list-inside mb-4 ml-4" {...props} />
              ),
              ol: ({ ...props }: any) => (
                <ol className="list-decimal list-inside mb-4 ml-4" {...props} />
              ),
              li: ({ ...props }: any) => (
                <li className="mb-2 text-gray-300" {...props} />
              ),
              code: ({ inline, ...props }: any) =>
                inline ? (
                  <code
                    className="bg-secondary text-primary px-2 py-1 rounded text-sm font-mono"
                    {...props}
                  />
                ) : (
                  <code
                    className="block bg-secondary text-primary p-4 rounded my-4 overflow-x-auto font-mono text-sm"
                    {...props}
                  />
                ),
              pre: ({ ...props }: any) => (
                <pre className="mb-4 overflow-x-auto" {...props} />
              ),
              blockquote: ({ ...props }: any) => (
                <blockquote
                  className="border-l-4 border-secondary pl-4 my-4 italic text-gray-300"
                  {...props}
                />
              ),
              a: ({ ...props }: any) => (
                <a
                  className="text-secondary underline hover:opacity-70"
                  {...props}
                />
              ),
            }}
          >
            {content}
          </ReactMarkdown>
        </article>

        {/* Footer */}
        <div className="mt-12 md:mt-16 pt-8 border-t border-secondary">
          <Link
            href="/"
            className="inline-flex items-center gap-2 hover:opacity-70 transition-opacity text-sm"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>/Back to articles</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
