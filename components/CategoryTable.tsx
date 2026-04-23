"use client";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

interface CategoryItem {
  id: string | number;
  category_name: string;
}

interface Props {
  className?: string;
  categories?: CategoryItem[];
  onSelectionChange?: (selectedIds: string[]) => void;
}

export default function CategoryTable({
  className = "",
  categories = [],
  onSelectionChange,
}: Props) {
  const [checkedItems, setCheckedItems] = useState<Set<string | number>>(
    new Set(),
  );
  const [isExpanded, setIsExpanded] = useState(true);

  const handleCheckboxChange = (id: string | number) => {
    const newCheckedItems = new Set(checkedItems);

    if (newCheckedItems.has(id)) {
      newCheckedItems.delete(id);
    } else {
      newCheckedItems.add(id);
    }

    setCheckedItems(newCheckedItems);

    // Call the callback immediately when selection changes
    if (onSelectionChange) {
      const selectedIds = Array.from(newCheckedItems).map((id) =>
        id.toString(),
      );
      onSelectionChange(selectedIds);
    }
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
      <div
        className="w-[80%] border-b pb-1 font-medium flex items-center gap-2 cursor-pointer hover:opacity-70"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <span>/Categories</span>
        {isExpanded ? (
          <ChevronUp className="w-4 h-4" />
        ) : (
          <ChevronDown className="w-4 h-4" />
        )}
      </div>
      {isExpanded && (
        <div className="pt-2">
          {displayCategories.map((category) => (
            <div key={category.id} className="flex items-center gap-2 mb-2">
              <input
                type="checkbox"
                id={`category-${category.id}`}
                checked={checkedItems.has(category.id)}
                onChange={() => handleCheckboxChange(category.id)}
                className="w-4 h-4 border border-primary rounded cursor-pointer accent-primary
                           checked:background-black-100 checked:border-primary
                           focus:outline-none focus:ring-0 focus:ring-primary focus:ring-offset-1
                           relative after:content-['✓'] after:text-white after:text-xs 
                           after:absolute after:inset-0 after:flex after:items-center 
                           after:justify-center after:opacity-0 checked:after:opacity-100"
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
      )}
    </div>
  );
}
