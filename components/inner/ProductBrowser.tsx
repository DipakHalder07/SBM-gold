"use client";

import { useState } from "react";
import ProductCard from "./ProductCard";
import { productCategories, products, type ProductCategory } from "@/lib/products";

type Filter = "All" | ProductCategory;

/** Product list with a category filter. */
export default function ProductBrowser() {
  const [filter, setFilter] = useState<Filter>("All");
  const filters: Filter[] = ["All", ...productCategories];
  const shown = filter === "All" ? products : products.filter((p) => p.category === filter);

  return (
    <>
      <div className="sh-tabs" role="group" aria-label="Filter products by category">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={filter === item}
            className={filter === item ? "is-active" : ""}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <p className="sh-sr-only" role="status">
        Showing {shown.length} {shown.length === 1 ? "product" : "products"}
      </p>

      <div className={`sh-grid${filter === "All" ? " sh-grid--lead" : shown.length === 2 ? " sh-grid--two" : ""}`}>
        {shown.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </>
  );
}
