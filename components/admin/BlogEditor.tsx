"use client";
import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { X, Eye, Edit2, Loader2 } from "lucide-react";
import { Post, Category, PostInput, createPost, updatePost } from "@/lib/api";

interface Props {
  post?: Post | null;
  categories: Category[];
  onSave: (post: Post) => void;
  onCancel: () => void;
}

export default function BlogEditor({ post, categories, onSave, onCancel }: Props) {
  const [title, setTitle] = useState(post?.title ?? "");
  const [summary, setSummary] = useState(post?.summary ?? "");
  const [author, setAuthor] = useState(post?.author ?? "Harsh Verma");
  const [content, setContent] = useState(post?.content ?? "");
  const [selectedCats, setSelectedCats] = useState<number[]>(post?.categories ?? []);
  const [saving, setSaving] = useState(false);
  const [pane, setPane] = useState<"edit" | "preview">("edit");
  const [error, setError] = useState("");

  const toggleCat = (id: number) =>
    setSelectedCats((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id],
    );

  const handleSave = async (status: "draft" | "published") => {
    if (!title.trim()) {
      setError("Title is required.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      const data: PostInput = { title, summary, content, author, status, categories: selectedCats };
      const saved = post ? await updatePost(post.id, data) : await createPost(data);
      onSave(saved);
    } catch {
      setError("Failed to save. Is the backend running?");
    } finally {
      setSaving(false);
    }
  };

  const inputCls =
    "w-full border-b border-gray-300 bg-transparent py-2 px-1 text-sm focus:outline-none focus:border-primary transition-colors";

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b mb-4 flex-shrink-0">
        <h2 className="font-bold uppercase tracking-tight">
          {post ? "Edit Post" : "New Post"}
        </h2>
        <div className="flex items-center gap-2">
          {/* Mobile editor/preview toggle */}
          <div className="flex md:hidden border overflow-hidden text-xs uppercase font-semibold">
            <button
              onClick={() => setPane("edit")}
              className={`flex items-center gap-1 px-3 py-1.5 transition-colors ${pane === "edit" ? "bg-primary text-secondary" : "hover:bg-accent"}`}
            >
              <Edit2 className="w-3 h-3" /> Edit
            </button>
            <button
              onClick={() => setPane("preview")}
              className={`flex items-center gap-1 px-3 py-1.5 transition-colors ${pane === "preview" ? "bg-primary text-secondary" : "hover:bg-accent"}`}
            >
              <Eye className="w-3 h-3" /> Preview
            </button>
          </div>
          <button onClick={onCancel} className="p-1 hover:opacity-60 transition-opacity">
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 text-xs mb-4 flex-shrink-0">
          {error}
        </div>
      )}

      {/* Split pane — flex-1 + overflow-hidden so textareas can scroll */}
      <div className="flex flex-1 gap-0 overflow-hidden min-h-0">
        {/* ── Editor ── */}
        <div
          className={`flex flex-col gap-4 overflow-y-auto flex-1 pr-0 md:pr-6 ${pane === "preview" ? "hidden md:flex" : "flex"}`}
        >
          <div className="bg-gray-50 p-3 rounded border border-gray-200 flex-shrink-0">
            <input
              className={`${inputCls} font-bold text-base uppercase`}
              placeholder="Post title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="bg-gray-50 p-3 rounded border border-gray-200 flex-shrink-0">
            <input
              className={inputCls}
              placeholder="Short summary"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
            />
          </div>

          <div className="bg-gray-50 p-3 rounded border border-gray-200 flex-shrink-0">
            <input
              className={inputCls}
              placeholder="Author"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
            />
          </div>

          {/* Categories */}
          <div className="flex-shrink-0">
            <div className="text-xs uppercase font-semibold text-gray-500 mb-2">
              Categories
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => toggleCat(cat.id)}
                  className={`px-3 py-1 text-xs font-semibold border transition-colors ${selectedCats.includes(cat.id)
                      ? "bg-primary text-secondary border-primary"
                      : "bg-accent border-transparent hover:border-primary"
                    }`}
                >
                  {cat.category_name}
                </button>
              ))}
              {categories.length === 0 && (
                <span className="text-xs text-gray-400">No categories yet</span>
              )}
            </div>
          </div>

          {/* Markdown textarea with help text */}
          <div className="flex-1 flex flex-col min-h-0">
            <div className="text-xs uppercase font-semibold text-gray-500 mb-2 flex-shrink-0">
              Markdown Content
              <span className="text-gray-400 font-normal ml-2">
                (Supports # headings, **bold**, *italic*, `code`, and more)
              </span>
            </div>
            <textarea
              className="border p-3 text-sm font-mono flex-1 min-h-[300px] focus:outline-none focus:border-primary bg-gray-50 focus:bg-white resize-none transition-all focus:shadow-sm"
              placeholder={`# Your markdown here\n\n## Subheading\n\nStart writing...\n\n\`\`\`\nCode blocks work too\n\`\`\``}
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>
        </div>

        {/* ── Preview ── */}
        <div
          className={`flex-1 overflow-y-auto border-l pl-6 ${pane === "edit" ? "hidden md:block" : "block"}`}
        >
          <div className="text-xs uppercase font-semibold text-gray-400 mb-4">
            Live Preview
          </div>
          <div className="space-y-3">
            <h1 className="text-3xl md:text-4xl font-bold uppercase tracking-tight mb-3">
              {title || "Untitled"}
            </h1>
            {summary && (
              <p className="text-sm text-gray-500 mb-4 italic leading-relaxed">{summary}</p>
            )}
            {author && (
              <div className="text-xs text-gray-400 mb-4">
                <span className="font-semibold">Author:</span> {author}
              </div>
            )}
            {selectedCats.length > 0 && (
              <div className="mb-4 flex flex-wrap gap-2">
                {selectedCats.map((catId) => (
                  <span
                    key={catId}
                    className="bg-primary text-secondary text-xs px-2 py-1 rounded font-semibold"
                  >
                    {categories.find((c) => c.id === catId)?.category_name || `Cat ${catId}`}
                  </span>
                ))}
              </div>
            )}
          </div>
          <hr className="my-4 border-gray-300" />
          <div className="prose prose-sm max-w-none">
            <ReactMarkdown
              components={{
                h1: ({ ...props }: any) => (
                  <h1 className="text-3xl font-bold mt-6 mb-3 text-primary" {...props} />
                ),
                h2: ({ ...props }: any) => (
                  <h2 className="text-2xl font-bold mt-5 mb-2 text-primary" {...props} />
                ),
                h3: ({ ...props }: any) => (
                  <h3 className="text-xl font-bold mt-4 mb-2 text-primary" {...props} />
                ),
                h4: ({ ...props }: any) => (
                  <h4 className="text-lg font-bold mt-3 mb-1 text-primary" {...props} />
                ),
                h5: ({ ...props }: any) => (
                  <h5 className="text-base font-bold mt-2 mb-1 text-primary" {...props} />
                ),
                h6: ({ ...props }: any) => (
                  <h6 className="text-sm font-bold mt-2 mb-1 text-primary" {...props} />
                ),
                p: ({ ...props }: any) => (
                  <p className="mb-3 leading-7 text-gray-700" {...props} />
                ),
                ul: ({ ...props }: any) => (
                  <ul className="list-disc list-inside mb-3 ml-4 text-gray-700" {...props} />
                ),
                ol: ({ ...props }: any) => (
                  <ol className="list-decimal list-inside mb-3 ml-4 text-gray-700" {...props} />
                ),
                li: ({ ...props }: any) => (
                  <li className="mb-2 text-gray-700" {...props} />
                ),
                blockquote: ({ ...props }: any) => (
                  <blockquote
                    className="border-l-4 border-primary pl-4 my-3 italic text-gray-600 bg-gray-50 py-2"
                    {...props}
                  />
                ),
                code: ({ inline, className, ...props }: any) =>
                  inline ? (
                    <code
                      className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded text-sm font-mono"
                      {...props}
                    />
                  ) : (
                    <code
                      className="block bg-gray-900 text-green-400 p-4 rounded my-3 overflow-x-auto font-mono text-sm leading-relaxed whitespace-pre"
                      {...props}
                    />
                  ),
                pre: ({ ...props }: any) => (
                  <pre className="mb-3 overflow-x-auto rounded" {...props} />
                ),
                a: ({ ...props }: any) => (
                  <a className="text-blue-600 hover:text-blue-800 underline" {...props} />
                ),
                img: ({ ...props }: any) => (
                  <img className="max-w-full h-auto rounded my-3" {...props} />
                ),
                table: ({ ...props }: any) => (
                  <table className="border-collapse border border-gray-300 w-full my-3" {...props} />
                ),
                thead: ({ ...props }: any) => (
                  <thead className="bg-gray-100" {...props} />
                ),
                tbody: ({ ...props }: any) => (
                  <tbody className="divide-y divide-gray-300" {...props} />
                ),
                tr: ({ ...props }: any) => (
                  <tr className="divide-x divide-gray-300" {...props} />
                ),
                th: ({ ...props }: any) => (
                  <th className="p-2 text-left font-semibold text-primary" {...props} />
                ),
                td: ({ ...props }: any) => (
                  <td className="p-2 text-gray-700" {...props} />
                ),
                hr: ({ ...props }: any) => (
                  <hr className="my-4 border-gray-300" {...props} />
                ),
              }}
            >
              {content || "*Start writing to see a preview…*"}
            </ReactMarkdown>
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex items-center gap-3 pt-4 border-t mt-4 flex-shrink-0">
        <button
          onClick={() => handleSave("draft")}
          disabled={saving}
          className="px-4 py-2 text-sm uppercase font-semibold border border-primary hover:bg-secondary transition-colors disabled:opacity-40 flex items-center gap-2"
        >
          {saving && <Loader2 className="w-3 h-3 animate-spin" />}
          Save Draft
        </button>
        <button
          onClick={() => handleSave("published")}
          disabled={saving}
          className="px-4 py-2 text-sm uppercase font-semibold bg-primary text-secondary hover:opacity-80 transition-opacity disabled:opacity-40 flex items-center gap-2"
        >
          {saving && <Loader2 className="w-3 h-3 animate-spin" />}
          Publish
        </button>
        <button
          onClick={onCancel}
          className="ml-auto text-sm text-gray-400 hover:text-gray-700 transition-colors"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
