// This file contains sample blog post data
// Structure is designed to be easily replaceable with backend API calls
// To migrate to backend: Replace with API calls to /api/blog/[id]

export interface BlogPostDetail {
  id: number;
  date: string;
  title: string;
  author: string;
  categories: number[];
  summary: string;
  content: string; // Markdown format
}

export const BLOG_POSTS_DETAIL: Record<number, BlogPostDetail> = {
  1: {
    id: 1,
    date: "2025.7.10",
    title: "Databricks asset bundle based MLOps Platform",
    author: "Harsh Verma",
    categories: [1, 6],
    summary:
      "Workflow patterns provide repeatable solutions to common developer problems. This pattern helps automate creating early fraud alerts when streamlining refunds.",
    content: `# Databricks Asset Bundle Based MLOps Platform

## Introduction

Workflow patterns provide repeatable solutions to common developer problems. This comprehensive guide explores how to implement an MLOps platform using Databricks asset bundles, with a focus on automating fraud alert generation and refund processing.

## The Challenge

Modern data teams face several challenges when implementing production ML systems:

- **Complexity**: Managing multiple resource types and dependencies
- **Version Control**: Tracking changes across notebooks, models, and jobs
- **Deployment**: Automating the process from development to production
- **Monitoring**: Tracking performance and identifying issues

## Solution: Databricks Asset Bundles

Databricks Asset Bundles (DABs) provide a declarative way to define and manage your entire data and ML workflow.

### Key Features

1. **Infrastructure as Code**: Define all resources in YAML
2. **Version Control**: Keep everything in Git
3. **Environment Management**: Easily promote between dev, staging, and production
4. **Dependency Resolution**: Automatic handling of resource dependencies

## Implementation Example

\`\`\`yaml
resources:
  jobs:
    fraud_detection_job:
      name: "Fraud Detection Pipeline"
      tasks:
        - task_key: "train_model"
          notebook_task:
            notebook_path: "notebooks/train_model"
        - task_key: "score_transactions"
          notebook_task:
            notebook_path: "notebooks/score_transactions"
          depends_on:
            - task_key: "train_model"
\`\`\`

## Best Practices

- Keep your notebooks modular and focused
- Use parameters for flexibility
- Implement proper error handling
- Monitor job runs and set up alerts

## Conclusion

By leveraging Databricks asset bundles, teams can create robust, maintainable MLOps platforms that scale with their needs.
`,
  },
  2: {
    id: 2,
    date: "2025.8.13",
    title: "Mini Redis in golang using tokio",
    author: "Harsh Verma",
    categories: [2, 4],
    summary:
      "Building a lightweight Redis implementation in Go using async patterns. This explores concurrent programming and network protocols.",
    content: `# Mini Redis in GoLang Using Tokio

## Overview

In this article, we'll build a lightweight Redis implementation in Go, leveraging async patterns and the Tokio runtime for high-performance concurrent operations.

## Why Build Your Own Redis?

Understanding how Redis works internally is invaluable for:

- Learning about data structures and algorithms
- Understanding network programming
- Exploring async/await patterns
- Building performant concurrent systems

## Architecture

Our mini Redis will support:

- In-memory key-value storage
- Multiple concurrent clients
- Basic commands (GET, SET, DEL, INCR)
- TTL (Time To Live) support
- Persistence to disk

## Core Components

### 1. Network Handler

\`\`\`go
use tokio::net::{TcpListener, TcpStream};

pub async fn handle_client(socket: TcpStream) {
    // Handle RESP protocol
    // Parse commands
    // Execute operations
}
\`\`\`

### 2. Data Store

\`\`\`go
use std::sync::Arc;
use tokio::sync::RwLock;
use std::collections::HashMap;

type Db = Arc<RwLock<HashMap<String, Value>>>;
\`\`\`

### 3. Command Parser

Implement RESP (REdis Serialization Protocol) parser for client commands.

## Performance Considerations

- Use thread-safe data structures
- Implement proper locking strategies
- Consider memory efficiency
- Profile for bottlenecks

## Testing

\`\`\`go
#[tokio::test]
async fn test_set_get() {
    let db = create_test_db();
    db.set("key", "value").await;
    assert_eq!(db.get("key").await, Some("value"));
}
\`\`\`

## Conclusion

Building a mini Redis clone teaches you valuable lessons about systems programming and concurrent design patterns that apply to many production systems.
`,
  },
  3: {
    id: 3,
    date: "2025.7.15",
    title: "Advanced C++ Memory Management",
    author: "Sarah Johnson",
    categories: [3],
    summary:
      "Deep dive into modern C++ memory management techniques including smart pointers, RAII, and memory pools for high-performance applications.",
    content: `# Advanced C++ Memory Management

## Executive Summary

Modern C++ provides powerful tools for memory management that help prevent common pitfalls like memory leaks, dangling pointers, and use-after-free errors.

## The Problem with Raw Pointers

\`\`\`cpp
void processData() {
    int* data = new int[1000];
    // ... do something with data ...
    if (error) return; // Oops! Memory leak
    delete[] data;
}
\`\`\`

## Smart Pointers to the Rescue

### std::unique_ptr

Exclusive ownership - only one owner at a time:

\`\`\`cpp
#include <memory>

std::unique_ptr<int[]> data(new int[1000]);
// Automatically freed when data goes out of scope
\`\`\`

### std::shared_ptr

Shared ownership with reference counting:

\`\`\`cpp
std::shared_ptr<MyClass> obj = std::make_shared<MyClass>();
auto obj2 = obj; // Reference count: 2
// Automatically freed when last reference is destroyed
\`\`\`

## RAII (Resource Acquisition Is Initialization)

RAII is the foundation of C++ resource management:

\`\`\`cpp
class FileManager {
    FILE* handle;
public:
    FileManager(const char* filename) {
        handle = fopen(filename, "r");
    }
    ~FileManager() {
        if (handle) fclose(handle);
    }
};
\`\`\`

## Memory Pools

For high-performance applications, consider pre-allocating memory:

\`\`\`cpp
class MemoryPool {
    std::vector<char> buffer;
    size_t offset = 0;
public:
    void* allocate(size_t size) {
        void* ptr = &buffer[offset];
        offset += size;
        return ptr;
    }
};
\`\`\`

## Best Practices

1. **Prefer stack allocation** when possible
2. **Use smart pointers** instead of raw pointers
3. **Follow RAII principles** for all resources
4. **Avoid circular references** with shared_ptr
5. **Profile memory usage** in production

## Conclusion

Mastering memory management is crucial for writing efficient, reliable C++ code.
`,
  },
  4: {
    id: 4,
    date: "2025.7.20",
    title: "Python Data Pipeline Optimization",
    author: "Mike Chen",
    categories: [5, 1],
    summary:
      "Optimizing data processing pipelines in Python using pandas, numpy, and multiprocessing for large-scale data analysis.",
    content: `# Python Data Pipeline Optimization

## Introduction

As data grows, pipeline performance becomes critical. This guide covers techniques to optimize Python data pipelines for speed and efficiency.

## Challenge: The Naive Approach

\`\`\`python
import pandas as pd

# Slow: processes entire dataframe in Python
df = pd.read_csv('huge_dataset.csv')
for index, row in df.iterrows():
    process_row(row)  # Very slow!
\`\`\`

## Solution 1: Vectorization with NumPy

\`\`\`python
import numpy as np

# Fast: vectorized operation
data = np.array([...])
result = np.where(data > threshold, data * 2, data)
\`\`\`

## Solution 2: Pandas Optimization

\`\`\`python
# Use apply with built-in functions
df['result'] = df['value'].apply(lambda x: x * 2)

# Better: use built-in operations
df['result'] = df['value'] * 2
\`\`\`

## Solution 3: Parallel Processing

\`\`\`python
from multiprocessing import Pool

def process_batch(batch):
    return batch.apply(complex_function)

# Split into chunks and process in parallel
chunks = np.array_split(df, num_cores)
with Pool(num_cores) as pool:
    results = pool.map(process_batch, chunks)

result_df = pd.concat(results)
\`\`\`

## Solution 4: Chunked Processing

\`\`\`python
# Process large files in chunks
for chunk in pd.read_csv('huge_file.csv', chunksize=10000):
    process_chunk(chunk)
    # Memory efficient!
\`\`\`

## Performance Metrics

\`\`\`python
import time

def benchmark_pipeline(name, func):
    start = time.time()
    func()
    elapsed = time.time() - start
    print(f"{name}: {elapsed:.2f}s")
\`\`\`

## Best Practices

1. **Profile first** - identify bottlenecks
2. **Use vectorization** over loops
3. **Process in chunks** for large datasets
4. **Leverage multiprocessing** for CPU-bound tasks
5. **Monitor memory usage** to prevent OOM errors

## Conclusion

Optimized data pipelines can achieve 10-100x speedups through smart use of Python libraries and parallel processing.
`,
  },
  5: {
    id: 5,
    date: "2025.7.25",
    title: "Rust Web Services with Tokio",
    author: "Alex Rodriguez",
    categories: [2],
    summary:
      "Building high-performance web services in Rust using the Tokio async runtime and exploring zero-cost abstractions.",
    content: `# Rust Web Services with Tokio

## Getting Started

Tokio is Rust's premier async runtime for building high-performance web services with minimal overhead.

## Why Tokio?

- **Asynchronous**: Handle thousands of concurrent connections
- **Efficient**: Minimal memory overhead per task
- **Safe**: Rust's memory safety guarantees
- **Fast**: Zero-cost abstractions

## Basic HTTP Server

\`\`\`rust
use tokio::net::TcpListener;
use std::sync::Arc;

#[tokio::main]
async fn main() {
    let listener = TcpListener::bind("127.0.0.1:3000")
        .await
        .unwrap();
    
    loop {
        let (socket, _) = listener.accept().await.unwrap();
        tokio::spawn(async move {
            handle_connection(socket).await;
        });
    }
}
\`\`\`

## Using Hyper for HTTP

\`\`\`rust
use hyper::{Body, Response, Server};

async fn handle_request(_req: Request<Body>) -> Result<Response<Body>> {
    Ok(Response::new(Body::from("Hello, World!")))
}

#[tokio::main]
async fn main() {
    let make_svc = hyper::service::make_service_fn(|_conn| async {
        Ok::<_, Infallible>(hyper::service::service_fn(handle_request))
    });
    
    Server::bind(&addr)
        .serve(make_svc)
        .await
        .unwrap();
}
\`\`\`

## Structured Concurrency

\`\`\`rust
let (tx, mut rx) = tokio::sync::mpsc::channel(100);

tokio::spawn(async move {
    // Producer
    for i in 0..10 {
        tx.send(i).await.ok();
    }
});

// Consumer
while let Some(value) = rx.recv().await {
    println!("Received: {}", value);
}
\`\`\`

## Error Handling

\`\`\`rust
match operation().await {
    Ok(result) => handle_success(result),
    Err(e) => {
        eprintln!("Error: {}", e);
        // Handle gracefully
    }
}
\`\`\`

## Performance Tips

1. **Use tokio::spawn** for parallel tasks
2. **Batch operations** to reduce context switches
3. **Profile with flamegraphs** to find bottlenecks
4. **Use connection pooling** for databases
5. **Monitor metrics** with OpenTelemetry

## Testing Async Code

\`\`\`rust
#[tokio::test]
async fn test_async_function() {
    let result = my_async_func().await;
    assert_eq!(result, expected);
}
\`\`\`

## Conclusion

Tokio empowers Rust developers to build incredibly fast and reliable web services with confidence.
`,
  },
  6: {
    id: 6,
    date: "2025.8.01",
    title: "Go Microservices Architecture",
    author: "Jennifer Liu",
    categories: [4, 6],
    summary:
      "Designing scalable microservices architecture in Go with proper error handling, logging, and service discovery patterns.",
    content: `# Go Microservices Architecture

## Introduction

Go's simplicity and performance make it excellent for building microservices. This guide covers best practices for production-ready microservices.

## Service Structure

\`\`\`go
package main

type Service struct {
    db    *Database
    cache Cache
    log   Logger
}

func (s *Service) HandleRequest(w http.ResponseWriter, r *http.Request) {
    // Handle request
}
\`\`\`

## Error Handling

\`\`\`go
func process() error {
    data, err := readData()
    if err != nil {
        return fmt.Errorf("failed to read data: %w", err)
    }
    return nil
}
\`\`\`

## Structured Logging

\`\`\`go
import "log/slog"

slog.Info("processing request",
    "user_id", userID,
    "status", "success",
)
\`\`\`

## Service Discovery

\`\`\`go
// Using Consul for service discovery
func registerService(client *api.Client) error {
    registration := &api.AgentServiceRegistration{
        ID:      "service-1",
        Name:    "my-service",
        Port:    8080,
        Address: "localhost",
    }
    return client.Agent().ServiceRegister(registration)
}
\`\`\`

## Database Connections

\`\`\`go
// Connection pooling with sqlc
type Queries struct {
    db *sql.DB
}

func (q *Queries) GetUser(ctx context.Context, id int64) (*User, error) {
    // Auto-generated database code
}
\`\`\`

## API Gateway Pattern

\`\`\`go
func routeRequest(r *http.Request) Response {
    switch r.URL.Path {
    case "/users":
        return userService.List()
    case "/orders":
        return orderService.List()
    default:
        return NotFound()
    }
}
\`\`\`

## Graceful Shutdown

\`\`\`go
server := &http.Server{Addr: ":8080"}

go func() {
    sigint := make(chan os.Signal, 1)
    signal.Notify(sigint, os.Interrupt)
    <-sigint
    server.Shutdown(context.Background())
}()

server.ListenAndServe()
\`\`\`

## Testing

\`\`\`go
func TestUserService(t *testing.T) {
    service := NewUserService(&mockDB{})
    user, err := service.GetUser(1)
    
    if err != nil {
        t.Fatalf("unexpected error: %v", err)
    }
}
\`\`\`

## Deployment Considerations

- Use containers for consistent environments
- Implement health checks for load balancers
- Monitor service metrics
- Implement circuit breakers
- Use centralized logging

## Conclusion

Building microservices in Go provides excellent performance and developer experience when following these architectural patterns.
`,
  },
  7: {
    id: 7,
    date: "2025.8.05",
    title: "CI/CD Best Practices for Data Teams",
    author: "David Kim",
    categories: [6, 5],
    summary:
      "Implementing robust CI/CD pipelines for data science projects with automated testing, deployment, and monitoring.",
    content: `# CI/CD Best Practices for Data Teams

## The Data Pipeline Challenge

Data teams face unique CI/CD challenges:

- **Model Drift**: Models degrade over time
- **Data Quality**: Bad data breaks pipelines
- **Reproducibility**: Different results on different runs
- **Monitoring**: Hard to detect failures early

## Version Control Everything

\`\`\`yaml
.
├── data/
│   ├── raw/
│   ├── processed/
│   └── .gitignore
├── models/
│   └── model-v1.pkl (tracked with DVC)
├── notebooks/
│   └── eda.ipynb
├── src/
│   ├── preprocess.py
│   ├── train.py
│   └── predict.py
└── tests/
    └── test_preprocess.py
\`\`\`

## Automated Testing for Data

\`\`\`python
import pytest

def test_data_quality():
    df = load_data()
    # No nulls in critical columns
    assert df[['id', 'value']].notna().all()
    # Value ranges are correct
    assert (df['value'] >= 0).all()
    assert (df['value'] <= 100).all()

def test_model_performance():
    model = load_model()
    metrics = evaluate(model)
    # Model baseline performance
    assert metrics['accuracy'] > 0.85
\`\`\`

## GitHub Actions Pipeline

\`\`\`yaml
name: Data Pipeline
on: [push]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-python@v2
      - run: pip install -r requirements.txt
      - run: pytest tests/
      
  train:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - run: python src/train.py
      - run: python src/evaluate.py
      
  deploy:
    needs: train
    runs-on: ubuntu-latest
    steps:
      - run: aws s3 cp model.pkl s3://bucket/models/
\`\`\`

## Data Validation with Great Expectations

\`\`\`python
import great_expectations as ge

suite = ge.load_expectation_suite("my_suite")
batch = ge.load_dataset_as_context(df)
results = batch.validate(suite)

if not results.success:
    raise ValueError("Data validation failed")
\`\`\`

## Monitoring in Production

\`\`\`python
import datadog

# Track model predictions
dd.gauge('model.predictions', len(predictions))

# Track data drift
data_drift = calculate_drift(current_data, baseline_data)
dd.gauge('model.data_drift', data_drift)

# Alert on issues
if data_drift > threshold:
    send_alert("Data drift detected!")
\`\`\`

## Key Metrics to Track

1. **Data Quality**: Null rates, schema changes
2. **Model Performance**: Accuracy, precision, recall
3. **Pipeline Health**: Success rate, execution time
4. **Resource Usage**: CPU, memory, cost

## Best Practices Summary

- Test data quality rigorously
- Version models and datasets
- Automate retraining workflows
- Monitor for data drift
- Document dependencies clearly
- Use containerization for reproducibility

## Conclusion

Implementing robust CI/CD for data teams ensures reliable, maintainable, and scalable machine learning systems.
`,
  },
  8: {
    id: 8,
    date: "2025.8.10",
    title: "Cross-Platform Development with C++",
    author: "Emma Watson",
    categories: [3, 6],
    summary:
      "Building cross-platform applications in C++ using modern tooling and libraries for Windows, macOS, and Linux deployment.",
    content: `# Cross-Platform Development with C++

## The Challenge

Developing for multiple platforms introduces complexity:

- Different APIs and system calls
- Varying toolchains and compilers
- Platform-specific dependencies
- Testing across environments

## Modern Approaches

### 1. CMake Build System

\`\`\`cmake
cmake_minimum_required(VERSION 3.16)
project(MyApp)

set(CMAKE_CXX_STANDARD 17)

# Platform-specific sources
if(WIN32)
    set(PLATFORM_SOURCES src/windows_impl.cpp)
elseif(APPLE)
    set(PLATFORM_SOURCES src/macos_impl.cpp)
else()
    set(PLATFORM_SOURCES src/linux_impl.cpp)
endif()

add_executable(myapp \${SOURCES} \${PLATFORM_SOURCES})
\`\`\`

### 2. Abstraction Layers

\`\`\`cpp
// Platform-independent interface
class FileSystem {
public:
    virtual ~FileSystem() = default;
    virtual std::vector<std::string> listDir(const std::string& path) = 0;
};

// Windows implementation
class WindowsFileSystem : public FileSystem {
    std::vector<std::string> listDir(const std::string& path) override {
        // Windows-specific code
    }
};

// Unix implementation
class UnixFileSystem : public FileSystem {
    std::vector<std::string> listDir(const std::string& path) override {
        // Unix-specific code
    }
};
\`\`\`

### 3. Dependency Management

\`\`\`cpp
// Use vcpkg for cross-platform dependencies
// vcpkg.json
{
    "name": "myapp",
    "version": "1.0.0",
    "dependencies": [
        "boost",
        "sqlite3",
        "openssl"
    ]
}
\`\`\`

## Using Qt for GUI Applications

\`\`\`cpp
#include <QApplication>
#include <QPushButton>

int main(int argc, char *argv[]) {
    QApplication app(argc, argv);
    
    QPushButton button("Click me!");
    button.show();
    
    return app.exec();
}
\`\`\`

## Testing Across Platforms

\`\`\`cpp
#ifdef _WIN32
#define PLATFORM_TEST(name) TEST(Windows, name)
#elif __APPLE__
#define PLATFORM_TEST(name) TEST(macOS, name)
#else
#define PLATFORM_TEST(name) TEST(Linux, name)
#endif

PLATFORM_TEST(FileOperations) {
    // Platform-specific test logic
}
\`\`\`

## Continuous Integration

\`\`\`.github/workflows/cross-platform.yml
name: Cross-Platform Build
on: [push]

jobs:
  build:
    strategy:
      matrix:
        os: [ubuntu-latest, windows-latest, macos-latest]
    runs-on: \${{ matrix.os }}
    steps:
      - uses: actions/checkout@v2
      - run: cmake -B build
      - run: cmake --build build
      - run: ctest --output-on-failure
\`\`\`

## Best Practices

1. **Use portable libraries** (Boost, Qt, etc.)
2. **Abstract platform-specific code** behind interfaces
3. **Test on all platforms** regularly
4. **Use modern build tools** (CMake, Clang)
5. **Follow platform guidelines** for UI/UX
6. **Document dependencies** clearly

## Conclusion

With modern C++ tooling and architectural practices, cross-platform development is more achievable than ever.
`,
  },
};
