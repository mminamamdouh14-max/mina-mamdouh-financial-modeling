"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "./ProductCard";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/product";

export function ProductsExplorer({ products }: { products: Product[] }) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(products.map((p) => p.category)))],
    [products]
  );
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? products : products.filter((p) => p.category === active);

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
        {filtered.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-10 text-sm text-gray-500">
          No products in this category yet.
        </p>
      )}
    </div>
  );
}
