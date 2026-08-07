const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

// Fail fast instead of hanging forever when the backend is slow or unreachable.
// Without this, a stalled backend blocks server-side rendering indefinitely.
const READ_TIMEOUT_MS = 8000;
const WRITE_TIMEOUT_MS = 15000;

function withTimeout(init: RequestInit, ms: number): RequestInit {
  return { ...init, signal: AbortSignal.timeout(ms) };
}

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
    const res = await fetch(
      `${API_URL}/api/posts${all ? '?status=all' : ''}`,
      withTimeout({ cache: 'no-store' }, READ_TIMEOUT_MS),
    );
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export async function fetchPost(id: number): Promise<Post | null> {
  try {
    const res = await fetch(
      `${API_URL}/api/posts/${id}`,
      withTimeout({ cache: 'no-store' }, READ_TIMEOUT_MS),
    );
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

export async function fetchCategories(): Promise<Category[]> {
  try {
    const res = await fetch(
      `${API_URL}/api/categories`,
      withTimeout({ cache: 'no-store' }, READ_TIMEOUT_MS),
    );
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

// ── Writes ─────────────────────────────────────────────────────────────────

export async function createPost(data: PostInput): Promise<Post> {
  const res = await fetch(`${API_URL}/api/posts`, withTimeout({
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }, WRITE_TIMEOUT_MS));
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function updatePost(id: number, data: PostInput): Promise<Post> {
  const res = await fetch(`${API_URL}/api/posts/${id}`, withTimeout({
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }, WRITE_TIMEOUT_MS));
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function deletePost(id: number): Promise<void> {
  const res = await fetch(`${API_URL}/api/posts/${id}`, withTimeout({ method: 'DELETE' }, WRITE_TIMEOUT_MS));
  if (!res.ok) throw new Error(await res.text());
}

export async function createCategory(name: string): Promise<Category> {
  const res = await fetch(`${API_URL}/api/categories`, withTimeout({
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name }),
  }, WRITE_TIMEOUT_MS));
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function deleteCategory(id: number): Promise<void> {
  const res = await fetch(`${API_URL}/api/categories/${id}`, withTimeout({ method: 'DELETE' }, WRITE_TIMEOUT_MS));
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
    const res = await fetch(`${API_URL}/api/auth/login`, withTimeout({
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
      credentials: 'include', // Include cookies for session
    }, WRITE_TIMEOUT_MS));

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
    await fetch(`${API_URL}/api/auth/logout`, withTimeout({
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
    }, WRITE_TIMEOUT_MS));
  } catch (error) {
    console.error('Logout failed:', error);
  }
}

export async function checkAuth(): Promise<boolean> {
  try {
    const res = await fetch(`${API_URL}/api/auth/check`, withTimeout({
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
    }, READ_TIMEOUT_MS));

    if (res.ok) {
      const data = await res.json();
      return data.authenticated === true;
    }
    return false;
  } catch (error) {
    return false;
  }
}
