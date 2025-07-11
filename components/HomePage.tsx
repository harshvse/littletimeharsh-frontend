import CategoryTable from "./UI/CategoryTable";
import Feed from "./UI/Feed";
import Title from "./UI/Title";
interface Props {
  className?: string;
}

export default function HomePage({ className = "" }: Props) {
  const jsonData = [
    { id: 1, category_name: "Databricks" },
    { id: 2, category_name: "Rust" },
    { id: 3, category_name: "C++" },
    { id: 4, category_name: "GoLang" },
    { id: 5, category_name: "Python" },
  ];
  const blogFeed = [
    {
      id: 1,
      date: "2025.7.10",
      title: "Databricks asset bundle based MLOps Platform",
      summary:
        "Workflow patterns provide repeatable solutions to common developer problems. This pattern helps automate creating early fraud alerts when streamlining refunds.",
      author: "Harsh Verma",
      categories: ["databricks", "ci/cd"],
    },
    {
      id: 2,
      date: "2025.8.13",
      title: "Mini Redis in golang using tokio",
      summary:
        "Workflow patterns provide repeatable solutions to common developer problems. This pattern helps automate creating early fraud alerts when streamlining refunds.",
      author: "Harsh Verma",
      categories: ["rust", "golang"],
    },
    {
      id: 3,
      date: "2025.7.10",
      title: "Databricks asset bundle based MLOps Platform",
      summary:
        "Workflow patterns provide repeatable solutions to common developer problems. This pattern helps automate creating early fraud alerts when streamlining refunds.",
      author: "Harsh Verma",
      categories: ["databricks", "ci/cd"],
    },
    {
      id: 4,
      date: "2025.7.10",
      title: "Databricks asset bundle based MLOps Platform",
      summary:
        "Workflow patterns provide repeatable solutions to common developer problems. This pattern helps automate creating early fraud alerts when streamlining refunds.",
      author: "Harsh Verma",
      categories: ["databricks", "ci/cd"],
    },
    {
      id: 5,
      date: "2025.7.10",
      title: "Databricks asset bundle based MLOps Platform",
      summary:
        "Workflow patterns provide repeatable solutions to common developer problems. This pattern helps automate creating early fraud alerts when streamlining refunds.",
      author: "Harsh Verma",
      categories: ["databricks", "ci/cd"],
    },
    {
      id: 6,
      date: "2025.7.10",
      title: "Databricks asset bundle based MLOps Platform",
      summary:
        "Workflow patterns provide repeatable solutions to common developer problems. This pattern helps automate creating early fraud alerts when streamlining refunds.",
      author: "Harsh Verma",
      categories: ["databricks", "ci/cd"],
    },
    {
      id: 7,
      date: "2025.7.10",
      title: "Databricks asset bundle based MLOps Platform",
      summary:
        "Workflow patterns provide repeatable solutions to common developer problems. This pattern helps automate creating early fraud alerts when streamlining refunds.",
      author: "Harsh Verma",
      categories: ["databricks", "ci/cd"],
    },
    {
      id: 8,
      date: "2025.7.10",
      title: "Databricks asset bundle based MLOps Platform",
      summary:
        "Workflow patterns provide repeatable solutions to common developer problems. This pattern helps automate creating early fraud alerts when streamlining refunds.",
      author: "Harsh Verma",
      categories: ["databricks", "ci/cd"],
    },
  ];
  return (
    <>
      <div className="col-span-4 text-7xl mt-6">
        <Title />
      </div>
      <div className="grid grid-cols-4 grid-rows-2 my-10 gap-5">
        <div className="w-full grid grid-cols-4 col-span-4 gap-20">
          <div className="col-span-1">
            <CategoryTable categories={jsonData} />
          </div>
          <div className="col-span-3">
            <Feed blogFeed={blogFeed} />
          </div>
        </div>
      </div>{" "}
    </>
  );
}
