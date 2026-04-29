# Frontend API Documentation

## Overview
This document details all external APIs called by the frontend, including request/response formats, authentication, and known issues.

**Base URL:** `http://localhost:4000` (from `.env.local`)

---

## Environment Variables

### Configuration
| Variable | Value | Purpose |
|----------|-------|---------|
| `NEXT_PUBLIC_API_URL` | `http://localhost:4000` | Backend API base URL |
| `NEXT_PUBLIC_ADMIN_PASSWORD` | `wizard-blog-2025` | Admin panel password (hardcoded in `.env.local`) |

### ⚠️ Security Issues
- **Hardcoded Password**: Admin password is stored in `.env.local` file in plain text
- **Public Prefix**: `NEXT_PUBLIC_*` variables are exposed to frontend code, making the password visible in browser environment
- **No Backend Authentication**: Password is checked client-side only in `/app/admin/page.tsx` - no API-level authentication/authorization

---

## API Endpoints

### 1. GET /api/posts
**Purpose:** Fetch all blog posts (with optional filtering)

**Request:**
```
GET /api/posts              # Only published posts
GET /api/posts?status=all   # All posts (published + draft)
```

**Headers:**
```
Cache: no-store
```

**Response Type:** `Post[]`

**Response Schema:**
```typescript
interface Post {
  id: number;
  title: string;
  summary: string;
  content: string;
  author: string;
  status: 'draft' | 'published';
  published_at: string | null;  // ISO date string or null
  created_at: string;           // ISO date string
  updated_at: string;           // ISO date string
  date: string;                 // Display date string (e.g., "2025.7.10")
  categories: number[];         // Array of category IDs
}
```

**Error Handling:** Returns empty array `[]` on any error

**Used By:**
- `app/page.tsx` - Homepage feed (published posts only)
- `app/admin/page.tsx` - Admin panel (all posts with `?status=all`)

---

### 2. GET /api/posts/:id
**Purpose:** Fetch a single blog post by ID

**Request:**
```
GET /api/posts/1
```

**Headers:**
```
Cache: no-store
```

**Response:** `Post` object (same schema as above)

**Response on 404:** Returns `null`

**Error Handling:** Returns `null` on any error

**Used By:**
- `app/blog/[id]/page.tsx` - Individual blog post page

---

### 3. POST /api/posts
**Purpose:** Create a new blog post

**Request:**
```
POST /api/posts
Content-Type: application/json

{
  "title": string;           // Required
  "summary": string;         // Required
  "content": string;         // Required (markdown format)
  "author": string;          // Required (default: "Harsh Verma")
  "status": "draft" | "published";  // Required
  "categories": number[];    // Array of category IDs, required (can be empty)
}
```

**Response:** `Post` object (with generated server fields like id, timestamps)

**Error Handling:** Throws error with response text on failure

**Status Codes:**
- `200 OK` - Success
- `4xx/5xx` - Error (returns error message in response body)

**Used By:**
- `components/admin/BlogEditor.tsx` - Create new post

---

### 4. PUT /api/posts/:id
**Purpose:** Update an existing blog post

**Request:**
```
PUT /api/posts/1
Content-Type: application/json

{
  "title": string;
  "summary": string;
  "content": string;
  "author": string;
  "status": "draft" | "published";
  "categories": number[];
}
```

**Response:** Updated `Post` object

**Error Handling:** Throws error with response text on failure

**Used By:**
- `components/admin/BlogEditor.tsx` - Edit existing post

---

### 5. DELETE /api/posts/:id
**Purpose:** Delete a blog post

**Request:**
```
DELETE /api/posts/1
```

**Response:** Empty response body (only status code matters)

**Error Handling:** Throws error with response text on failure

**Used By:**
- `app/admin/page.tsx` - Delete post from admin panel

**⚠️ Note:** Requires user confirmation before deletion

---

### 6. GET /api/categories
**Purpose:** Fetch all blog post categories

**Request:**
```
GET /api/categories
```

**Headers:**
```
Cache: no-store
```

**Response Type:** `Category[]`

**Response Schema:**
```typescript
interface Category {
  id: number;
  category_name: string;
}
```

**Error Handling:** Returns empty array `[]` on any error

**Used By:**
- `app/page.tsx` - Homepage (fetch categories for filtering)
- `app/blog/[id]/page.tsx` - Blog post page (create category lookup)
- `app/admin/page.tsx` - Admin panel (manage categories)
- `components/admin/BlogEditor.tsx` - Editor (display available categories)

---

### 7. POST /api/categories
**Purpose:** Create a new category

**Request:**
```
POST /api/categories
Content-Type: application/json

{
  "name": string  // Category name
}
```

**Response:** `Category` object with assigned `id`

**Error Handling:** Throws error with response text on failure

**⚠️ Note:** Error may indicate category already exists

**Used By:**
- `app/admin/page.tsx` - Admin panel category creation

---

### 8. DELETE /api/categories/:id
**Purpose:** Delete a category

**Request:**
```
DELETE /api/categories/1
```

**Response:** Empty response body

**Error Handling:** Throws error with response text on failure

**⚠️ Note:** Removes category from all associated posts

**Used By:**
- `app/admin/page.tsx` - Admin panel category deletion

**⚠️ Important:** Requires user confirmation before deletion

---

## Hardcoded Data

### 1. Categories Constant (`lib/constants.ts`)
```typescript
export const CATEGORIES = [
  { id: 1, category_name: "Databricks" },
  { id: 2, category_name: "Rust" },
  { id: 3, category_name: "C++" },
  { id: 4, category_name: "GoLang" },
  { id: 5, category_name: "Python" },
  { id: 6, category_name: "CI/CD" },
];
```

**Status:** ⚠️ Not used in active code - categories are fetched from API instead

### 2. Sample Blog Posts (`lib/blogData.ts`)
Contains hardcoded blog post data for IDs 1-2 with full markdown content.

**Status:** ⚠️ Not used in active code - all data comes from API

**Note:** File exists but is imported nowhere; can be safely removed

### 3. Default Author Name (`components/admin/BlogEditor.tsx`)
```typescript
const [author, setAuthor] = useState(post?.author ?? "Harsh Verma");
```

**Status:** Default fallback value when creating new posts

### 4. Admin Session Storage Key (`app/admin/page.tsx`)
```typescript
const STORAGE_KEY = "wblog_admin";
```

---

## Known Issues & Broken Functionality

### 1. ⛔ **Client-Side Only Authentication**
- **Location:** `app/admin/page.tsx`
- **Issue:** Admin password is validated only in the browser using `process.env.NEXT_PUBLIC_ADMIN_PASSWORD`
- **Risk:** Authentication can be bypassed by:
  - Disabling JavaScript
  - Modifying browser environment variables
  - Directly calling API endpoints
- **Status:** The backend has NO authentication/authorization checks
- **Recommendation:** Implement proper backend authentication (JWT tokens, API keys, etc.)

### 2. ⛔ **Hardcoded Sensitive Credentials**
- **Location:** `.env.local`
- **Issue:** Admin password stored in plain text in `.env.local`
- **Risk:** Exposed if:
  - Repository is committed with credentials
  - Server logs are exposed
  - `.env.local` is deployed to production
- **Status:** Should use `NEXT_PUBLIC_*` only for non-sensitive config
- **Recommendation:** Move to backend environment variables with proper secret management

### 3. ⚠️ **No Error Details in UI**
- **Location:** All API error handlers
- **Issue:** Generic error messages shown to users ("Failed to save. Is the backend running?")
- **Impact:** Difficult to debug issues in production
- **Recommendation:** Implement structured error handling with specific error codes

### 4. ⚠️ **No Validation of Category Assignments**
- **Location:** `components/admin/BlogEditor.tsx`
- **Issue:** Frontend allows selecting any category ID without validation
- **Risk:** Could assign non-existent category IDs to posts
- **Recommendation:** Validate against fetched categories list

### 5. ⚠️ **Unused Codebase Files**
- **Location:** `lib/blogData.ts`, `lib/constants.ts`
- **Issue:** Sample/hardcoded data files imported nowhere
- **Recommendation:** Remove unused files or document if they're meant for reference

### 6. ⚠️ **No Loading States for Category Operations**
- **Location:** `app/admin/page.tsx` - category deletion
- **Issue:** Deleting a category updates state optimistically without confirming response
- **Risk:** UI may show incorrect state if deletion fails
- **Recommendation:** Reload from API after deletion

---

## Request/Response Patterns

### Successful Response Pattern
```typescript
async function fetchData() {
  try {
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) return defaultValue;  // ← Treats 4xx/5xx as empty result
    return res.json();
  } catch {
    return defaultValue;  // ← Treats network errors as empty result
  }
}
```

### POST/PUT Error Pattern
```typescript
async function createData(data) {
  const res = await fetch(url, { method: 'POST', ... });
  if (!res.ok) throw new Error(await res.text());  // ← Throws on error
  return res.json();
}
```

**Inconsistency:** Read operations return empty/null on error, but write operations throw exceptions

---

## Cache Settings

- **GET /api/posts**: `cache: 'no-store'` - No caching
- **GET /api/posts/:id**: `cache: 'no-store'` - No caching
- **GET /api/categories**: `cache: 'no-store'` - No caching

**Impact:** All requests hit the backend on every page load (may cause performance issues with large datasets)

---

## Testing Notes

To test the API locally:

1. Start backend server on `http://localhost:4000`
2. Backend must implement all 8 endpoints documented above
3. All requests must return proper JSON responses
4. Status codes matter: `200 OK` for success, `4xx/5xx` for errors

### Manual API Tests
```bash
# Get all published posts
curl http://localhost:4000/api/posts

# Get all posts (including drafts)
curl "http://localhost:4000/api/posts?status=all"

# Get specific post
curl http://localhost:4000/api/posts/1

# Get categories
curl http://localhost:4000/api/categories

# Create post
curl -X POST http://localhost:4000/api/posts \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test",
    "summary": "Test summary",
    "content": "# Test",
    "author": "Harsh",
    "status": "draft",
    "categories": [1, 2]
  }'
```

---

## Summary Table

| Endpoint | Method | Auth | Data Flow | Status |
|----------|--------|------|-----------|--------|
| /api/posts | GET | ❌ None | Backend→Frontend | ✅ Working |
| /api/posts/:id | GET | ❌ None | Backend→Frontend | ✅ Working |
| /api/posts | POST | ❌ None* | Frontend→Backend | ⚠️ No backend auth |
| /api/posts/:id | PUT | ❌ None* | Frontend→Backend | ⚠️ No backend auth |
| /api/posts/:id | DELETE | ❌ None* | Frontend→Backend | ⚠️ No backend auth |
| /api/categories | GET | ❌ None | Backend→Frontend | ✅ Working |
| /api/categories | POST | ❌ None* | Frontend→Backend | ⚠️ No backend auth |
| /api/categories/:id | DELETE | ❌ None* | Frontend→Backend | ⚠️ No backend auth |

*Client-side password validation only (insecure)

---

## Recommendations

### High Priority
1. Implement backend authentication/authorization for write operations
2. Move admin password to backend environment variables
3. Validate category IDs against available categories in frontend

### Medium Priority
1. Implement consistent error handling (return vs throw)
2. Add error logging/tracking system
3. Remove unused data files (`blogData.ts`, unused parts of `constants.ts`)

### Low Priority
1. Consider adding caching strategy
2. Improve loading states and optimistic UI updates
3. Add request/response logging for debugging
