const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export interface Category {
  id: number;
  category_name: string;
}

export interface Post {
  id: number;
  title: string;
  summary: string;
  content: string;
  author: string;
  status: 'draft' | 'published';
  published_at: string | null;
  created_at: string;
  updated_at: string;
  date: string;
  categories: number[];
}

export type PostInput = {
  title: string;
  summary: string;
  content: string;
  author: string;
  status: 'draft' | 'published';
  categories: number[];
};

// ── Reads ──────────────────────────────────────────────────────────────────

export async function fetchPosts(all = false): Promise<Post[]> {
  try {
    const res = await fetch(`${API_URL}/api/posts${all ? '?status=all' : ''}`, {
      cache: 'no-store',
    });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export async function fetchPost(id: number): Promise<Post | null> {
  try {
    const res = await fetch(`${API_URL}/api/posts/${id}`, { cache: 'no-store' });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

export async function fetchCategories(): Promise<Category[]> {
  try {
    const res = await fetch(`${API_URL}/api/categories`, { cache: 'no-store' });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

// ── Writes ─────────────────────────────────────────────────────────────────

export async function createPost(data: PostInput): Promise<Post> {
  const res = await fetch(`${API_URL}/api/posts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function updatePost(id: number, data: PostInput): Promise<Post> {
  const res = await fetch(`${API_URL}/api/posts/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function deletePost(id: number): Promise<void> {
  const res = await fetch(`${API_URL}/api/posts/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error(await res.text());
}

export async function createCategory(name: string): Promise<Category> {
  const res = await fetch(`${API_URL}/api/categories`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name }),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function deleteCategory(id: number): Promise<void> {
  const res = await fetch(`${API_URL}/api/categories/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error(await res.text());
}

// ── Authentication ────────────────────────────────────────────────────────

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message?: string;
}

export async function login(username: string, password: string): Promise<LoginResponse> {
  try {
    const res = await fetch(`${API_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
      credentials: 'include', // Include cookies for session
    });

    if (res.ok) {
      const data = await res.json();
      return { success: true, message: data.message };
    } else if (res.status === 401) {
      const data = await res.json();
      return { success: false, message: data.message || 'Invalid username or password' };
    } else {
      return { success: false, message: 'Login failed. Please try again.' };
    }
  } catch (error) {
    return { success: false, message: 'Login failed. Please try again.' };
  }
}

export async function logout(): Promise<void> {
  try {
    await fetch(`${API_URL}/api/auth/logout`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
    });
  } catch (error) {
    console.error('Logout failed:', error);
  }
}

export async function checkAuth(): Promise<boolean> {
  try {
    const res = await fetch(`${API_URL}/api/auth/check`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
    });

    if (res.ok) {
      const data = await res.json();
      return data.authenticated === true;
    }
    return false;
  } catch (error) {
    return false;
  }
}
