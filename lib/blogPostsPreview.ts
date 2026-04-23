// Blog posts for the home page feed
// This contains minimal data for listing; full content is in blogData.ts

export interface BlogPostPreview {
  id: number;
  date: string;
  title: string;
  summary: string;
  author: string;
  categories: number[];
}

export const BLOG_POSTS_PREVIEW: BlogPostPreview[] = [
  {
    id: 1,
    date: "2025.7.10",
    title: "Databricks asset bundle based MLOps Platform",
    summary:
      "Workflow patterns provide repeatable solutions to common developer problems. This pattern helps automate creating early fraud alerts when streamlining refunds.",
    author: "Harsh Verma",
    categories: [1, 6],
  },
  {
    id: 2,
    date: "2025.8.13",
    title: "Mini Redis in golang using tokio",
    summary:
      "Building a lightweight Redis implementation in Go using async patterns. This explores concurrent programming and network protocols.",
    author: "Harsh Verma",
    categories: [2, 4],
  },
  {
    id: 3,
    date: "2025.7.15",
    title: "Advanced C++ Memory Management",
    summary:
      "Deep dive into modern C++ memory management techniques including smart pointers, RAII, and memory pools for high-performance applications.",
    author: "Sarah Johnson",
    categories: [3],
  },
  {
    id: 4,
    date: "2025.7.20",
    title: "Python Data Pipeline Optimization",
    summary:
      "Optimizing data processing pipelines in Python using pandas, numpy, and multiprocessing for large-scale data analysis.",
    author: "Mike Chen",
    categories: [5, 1],
  },
  {
    id: 5,
    date: "2025.7.25",
    title: "Rust Web Services with Tokio",
    summary:
      "Building high-performance web services in Rust using the Tokio async runtime and exploring zero-cost abstractions.",
    author: "Alex Rodriguez",
    categories: [2],
  },
  {
    id: 6,
    date: "2025.8.01",
    title: "Go Microservices Architecture",
    summary:
      "Designing scalable microservices architecture in Go with proper error handling, logging, and service discovery patterns.",
    author: "Jennifer Liu",
    categories: [4, 6],
  },
  {
    id: 7,
    date: "2025.8.05",
    title: "CI/CD Best Practices for Data Teams",
    summary:
      "Implementing robust CI/CD pipelines for data science projects with automated testing, deployment, and monitoring.",
    author: "David Kim",
    categories: [6, 5],
  },
  {
    id: 8,
    date: "2025.8.10",
    title: "Cross-Platform Development with C++",
    summary:
      "Building cross-platform applications in C++ using modern tooling and libraries for Windows, macOS, and Linux deployment.",
    author: "Emma Watson",
    categories: [3, 6],
  },
];
