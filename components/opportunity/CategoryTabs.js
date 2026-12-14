"use client";
import { useApp, useTr } from "@/script/app-provider";
import { categories, categoryLabel } from "@/script/opportunities";

export function CategoryTabs({ selected, onSelect }) {
  const { locale } = useApp();
  const tr = useTr();

  return (
    <div className="category-tabs" role="group" aria-label={tr("Kategori peluang", "Opportunity categories")}>
      {categories.map((item) => (
        <button
          key={item}
          type="button"
          className={selected === item ? "selected" : ""}
          aria-pressed={selected === item}
          onClick={() => onSelect(item)}
        >
          {categoryLabel(item, locale)}
        </button>
      ))}
    </div>
  );
}
