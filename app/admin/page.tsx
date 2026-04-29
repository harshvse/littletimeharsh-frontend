"use client";
import { useEffect, useState, useCallback } from "react";
import NavBar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogEditor from "@/components/admin/BlogEditor";
import {
  Post, Category,
  fetchPosts, fetchCategories,
  deletePost, createCategory, deleteCategory,
} from "@/lib/api";
import {
  PlusCircle, Trash2, Edit2, ExternalLink, Loader2,
  BookOpen, Tag, LogOut, Eye, EyeOff,
} from "lucide-react";
import Link from "next/link";

type Tab = "posts" | "editor" | "categories";

const STORAGE_KEY = "wblog_admin";

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [pwError, setPwError] = useState("");
  const [showPw, setShowPw] = useState(false);

  const [tab, setTab] = useState<Tab>("posts");
  const [posts, setPosts] = useState<Post[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [editingPost, setEditingPost] = useState<Post | null | undefined>(undefined); // undefined = not editing
  const [loading, setLoading] = useState(false);

  const [newCatName, setNewCatName] = useState("");
  const [catSaving, setCatSaving] = useState(false);
  const [catError, setCatError] = useState("");

  // ── Auth ──────────────────────────────────────────────────────────────
  useEffect(() => {
    if (sessionStorage.getItem(STORAGE_KEY) === "1") setAuthed(true);
  }, []);

  const handleLogin = () => {
    const correct = process.env.NEXT_PUBLIC_ADMIN_PASSWORD;
    if (password === correct) {
      sessionStorage.setItem(STORAGE_KEY, "1");
      setAuthed(true);
    } else {
      setPwError("Incorrect password.");
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(STORAGE_KEY);
    setAuthed(false);
    setPassword("");
  };

  // ── Data ──────────────────────────────────────────────────────────────
  const reload = useCallback(async () => {
    setLoading(true);
    const [p, c] = await Promise.all([fetchPosts(true), fetchCategories()]);
    setPosts(p);
    setCategories(c);
    setLoading(false);
  }, []);

  useEffect(() => {
    if (authed) reload();
  }, [authed, reload]);

  // ── Handlers ──────────────────────────────────────────────────────────
  const handleEditorSave = (saved: Post) => {
    reload();
    setEditingPost(undefined);
    setTab("posts");
  };

  const handleEdit = (post: Post) => {
    setEditingPost(post);
    setTab("editor");
  };

  const handleNew = () => {
    setEditingPost(null);
    setTab("editor");
  };

  const handleDelete = async (id: number, title: string) => {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
    await deletePost(id);
    reload();
  };

  const handleAddCategory = async () => {
    if (!newCatName.trim()) return;
    setCatSaving(true);
    setCatError("");
    try {
      const cat = await createCategory(newCatName.trim());
      setCategories((prev) => [...prev, cat]);
      setNewCatName("");
    } catch {
      setCatError("Failed to create (may already exist).");
    } finally {
      setCatSaving(false);
    }
  };

  const handleDeleteCategory = async (id: number, name: string) => {
    if (!confirm(`Delete category "${name}"? This removes it from all posts.`)) return;
    await deleteCategory(id);
    setCategories((prev) => prev.filter((c) => c.id !== id));
  };

  // ── Password Gate ─────────────────────────────────────────────────────
  if (!authed) {
    return (
      <div className="min-h-screen flex flex-col">
        <div className="px-4 sm:px-8 md:px-12 lg:px-20 flex-1">
          <header><NavBar /></header>
          <main className="flex items-center justify-center py-24">
            <div className="w-full max-w-sm">
              <h1 className="text-3xl font-bold uppercase tracking-tight mb-8">Admin</h1>
              <div className="relative mb-4">
                <input
                  type={showPw ? "text" : "password"}
                  className="w-full border-b border-gray-400 bg-transparent py-2 pr-10 focus:outline-none focus:border-primary text-sm"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setPwError(""); }}
                  onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                  autoFocus
                />
                <button
                  onClick={() => setShowPw((v) => !v)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                >
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {pwError && <p className="text-red-500 text-xs mb-3">{pwError}</p>}
              <button
                onClick={handleLogin}
                className="w-full bg-primary text-secondary py-2 text-sm uppercase font-semibold hover:opacity-80 transition-opacity"
              >
                Enter
              </button>
            </div>
          </main>
        </div>
        <footer className="w-full"><Footer /></footer>
      </div>
    );
  }

  // ── Admin UI ──────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen flex flex-col">
      <div className="px-4 sm:px-8 md:px-12 lg:px-20 flex-1 flex flex-col">
        <header><NavBar /></header>

        <main className="flex-1 flex flex-col py-6">
          {/* Admin header row */}
          <div className="flex items-center justify-between mb-6 border-b pb-4">
            <h1 className="text-2xl font-bold uppercase tracking-tight">Blog Manager</h1>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1 text-xs uppercase font-semibold text-gray-400 hover:text-gray-700 transition-colors"
            >
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>

          {/* Tabs */}
          <div className="flex gap-0 border-b mb-6 text-sm uppercase font-semibold">
            {([
              { id: "posts", icon: <BookOpen className="w-3.5 h-3.5" />, label: "Posts" },
              { id: "editor", icon: <Edit2 className="w-3.5 h-3.5" />, label: tab === "editor" && editingPost ? "Editing" : "New Post" },
              { id: "categories", icon: <Tag className="w-3.5 h-3.5" />, label: "Categories" },
            ] as { id: Tab; icon: React.ReactNode; label: string }[]).map(({ id, icon, label }) => (
              <button
                key={id}
                onClick={() => { setTab(id); if (id === "editor" && editingPost === undefined) setEditingPost(null); }}
                className={`flex items-center gap-1.5 px-4 py-2.5 border-b-2 transition-colors ${
                  tab === id ? "border-primary text-primary" : "border-transparent text-gray-400 hover:text-gray-700"
                }`}
              >
                {icon} {label}
              </button>
            ))}
          </div>

          {/* ── Posts Tab ── */}
          {tab === "posts" && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-gray-500">{posts.length} post{posts.length !== 1 ? "s" : ""} total</p>
                <button
                  onClick={handleNew}
                  className="flex items-center gap-2 bg-primary text-secondary px-4 py-2 text-xs uppercase font-semibold hover:opacity-80 transition-opacity"
                >
                  <PlusCircle className="w-4 h-4" /> New Post
                </button>
              </div>

              {loading ? (
                <div className="flex items-center gap-2 text-sm text-gray-400 py-8">
                  <Loader2 className="w-4 h-4 animate-spin" /> Loading…
                </div>
              ) : posts.length === 0 ? (
                <div className="text-center py-16 text-gray-400">
                  <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p className="text-sm">No posts yet. Create one!</p>
                </div>
              ) : (
                <div className="flex flex-col divide-y">
                  {/* Desktop header */}
                  <div className="hidden md:grid grid-cols-12 text-xs uppercase font-semibold text-gray-400 pb-2">
                    <div className="col-span-1">/Date</div>
                    <div className="col-span-6">/Title</div>
                    <div className="col-span-2">/Status</div>
                    <div className="col-span-2">/Author</div>
                    <div className="col-span-1"></div>
                  </div>

                  {posts.map((post) => (
                    <div key={post.id} className="py-3">
                      {/* Desktop row */}
                      <div className="hidden md:grid grid-cols-12 items-center gap-2">
                        <div className="col-span-1 text-xs text-gray-400">{post.date}</div>
                        <div className="col-span-6 font-medium text-sm uppercase truncate pr-4">
                          {post.title}
                        </div>
                        <div className="col-span-2">
                          <span className={`text-xs font-semibold px-2 py-0.5 ${
                            post.status === "published"
                              ? "bg-green-100 text-green-700"
                              : "bg-gray-100 text-gray-500"
                          }`}>
                            {post.status}
                          </span>
                        </div>
                        <div className="col-span-2 text-xs text-gray-500 truncate">{post.author}</div>
                        <div className="col-span-1 flex items-center justify-end gap-1">
                          <Link href={`/blog/${post.id}`} target="_blank" className="p-1.5 hover:bg-accent rounded transition-colors" title="View">
                            <ExternalLink className="w-3.5 h-3.5" />
                          </Link>
                          <button onClick={() => handleEdit(post)} className="p-1.5 hover:bg-accent rounded transition-colors" title="Edit">
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button onClick={() => handleDelete(post.id, post.title)} className="p-1.5 hover:bg-red-50 text-gray-400 hover:text-red-500 rounded transition-colors" title="Delete">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Mobile row */}
                      <div className="md:hidden flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <div className="text-xs text-gray-400 mb-0.5">{post.date}</div>
                          <div className="text-sm font-medium uppercase truncate">{post.title}</div>
                          <span className={`text-xs font-semibold px-1.5 py-0.5 mt-1 inline-block ${
                            post.status === "published" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"
                          }`}>
                            {post.status}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 flex-shrink-0">
                          <Link href={`/blog/${post.id}`} target="_blank" className="p-1.5 hover:bg-accent rounded"><ExternalLink className="w-3.5 h-3.5" /></Link>
                          <button onClick={() => handleEdit(post)} className="p-1.5 hover:bg-accent rounded"><Edit2 className="w-3.5 h-3.5" /></button>
                          <button onClick={() => handleDelete(post.id, post.title)} className="p-1.5 hover:bg-red-50 text-red-400 rounded"><Trash2 className="w-3.5 h-3.5" /></button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ── Editor Tab ── */}
          {tab === "editor" && (
            <div className="flex-1 flex flex-col min-h-0" style={{ minHeight: "70vh" }}>
              <BlogEditor
                post={editingPost}
                categories={categories}
                onSave={handleEditorSave}
                onCancel={() => { setTab("posts"); setEditingPost(undefined); }}
              />
            </div>
          )}

          {/* ── Categories Tab ── */}
          {tab === "categories" && (
            <div className="max-w-md">
              <div className="flex gap-2 mb-6">
                <input
                  className="flex-1 border-b bg-transparent py-2 text-sm focus:outline-none focus:border-primary"
                  placeholder="New category name"
                  value={newCatName}
                  onChange={(e) => { setNewCatName(e.target.value); setCatError(""); }}
                  onKeyDown={(e) => e.key === "Enter" && handleAddCategory()}
                />
                <button
                  onClick={handleAddCategory}
                  disabled={catSaving}
                  className="flex items-center gap-1.5 bg-primary text-secondary px-4 py-1.5 text-xs uppercase font-semibold hover:opacity-80 transition-opacity disabled:opacity-40"
                >
                  {catSaving ? <Loader2 className="w-3 h-3 animate-spin" /> : <PlusCircle className="w-3.5 h-3.5" />}
                  Add
                </button>
              </div>
              {catError && <p className="text-red-500 text-xs mb-3">{catError}</p>}

              {categories.length === 0 ? (
                <p className="text-sm text-gray-400">No categories yet.</p>
              ) : (
                <div className="flex flex-col divide-y">
                  {categories.map((cat) => (
                    <div key={cat.id} className="flex items-center justify-between py-2.5">
                      <span className="text-sm font-medium">{cat.category_name}</span>
                      <button
                        onClick={() => handleDeleteCategory(cat.id, cat.category_name)}
                        className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
                        title="Delete category"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </main>
      </div>
      <footer className="w-full"><Footer /></footer>
    </div>
  );
}
