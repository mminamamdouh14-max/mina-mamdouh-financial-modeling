"use client";

import { useMemo, useState } from "react";
import { ArticleCard } from "./ArticleCard";
import { cn } from "@/lib/utils";
import type { ContentItem } from "@/types/article";

export function ArticlesExplorer({ articles }: { articles: ContentItem[] }) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(articles.map((a) => a.category)))],
    [articles]
  );
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? articles : articles.filter((a) => a.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActive(category)}
            className={cn(
              "rounded-sm border px-4 py-2 text-sm font-medium transition-colors",
              active === category
                ? "border-navy-900 bg-navy-900 text-white"
                : "border-gray-200 text-gray-600 hover:border-navy-300 hover:text-navy-900"
            )}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
    </div>
  );
}
