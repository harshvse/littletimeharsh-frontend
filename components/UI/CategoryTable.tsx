"use client";
import { useState, useEffect } from "react";

interface CategoryItem {
  id: string | number;
  category_name: string;
}

interface Props {
  className?: string;
  categories?: CategoryItem[];
}

export default function CategoryTable({
  className = "",
  categories = [],
}: Props) {
  const [checkedItems, setCheckedItems] = useState<
    Record<string | number, boolean>
  >({});

  // Initialize checked items when categories change
  useEffect(() => {
    const initialCheckedItems: Record<string | number, boolean> = {};
    categories.forEach((category) => {
      initialCheckedItems[category.id] = false;
    });
    setCheckedItems(initialCheckedItems);
  }, [categories]);

  const handleCheckboxChange = (id: string | number) => {
    setCheckedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
    console.log(checkedItems);
  };

  // Sample JSON data - replace this with your actual data source
  const defaultCategories: CategoryItem[] = [
    { id: 1, category_name: "Databricks" },
    { id: 2, category_name: "Rust" },
    { id: 3, category_name: "C++" },
    { id: 4, category_name: "GoLang" },
  ];
  const displayCategories =
    categories.length > 0 ? categories : defaultCategories;

  return (
    <div className={`flex flex-col ${className}`}>
      <div className="w-[80%] border-b pb-1 font-medium">/Categories</div>
      <div className="pt-2">
        {displayCategories.map((category) => (
          <div key={category.id} className="flex items-center gap-2 mb-2">
            <input
              type="checkbox"
              id={`category-${category.id}`}
              checked={checkedItems[category.id] || false}
              onChange={() => handleCheckboxChange(category.id)}
              className="peer relative appearance-none
                w-4 h-4 border
                border-primary 
                cursor-pointer
                rounded
                checked:bg-secondary
                focus:outline-none
                focus:ring-offset-1"
            />
            <label
              htmlFor={`category-${category.id}`}
              className="cursor-pointer select-none"
            >
              <div className="w-full text-sm">{category.category_name}</div>
            </label>
          </div>
        ))}
      </div>
    </div>
  );
}
