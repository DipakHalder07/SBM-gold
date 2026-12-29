"use client";

import { useState } from "react";
import ProductCard from "./ProductCard";
import { productCategories, products, type ProductCategory } from "@/lib/products";

type Filter = "All" | ProductCategory;

/** Product catalog with shadcn segmented category tabs. */
export default function ProductBrowser() {
  const [filter, setFilter] = useState<Filter>("All");
  const filters: Filter[] = ["All", ...productCategories];
  const shown = filter === "All" ? products : products.filter((p) => p.category === filter);

  return (
    <>
      <div className="sh-tabs-wrap">
        <div className="sh-tabs" role="tablist" aria-label="Filter products by category">
          {filters.map((item) => {
            const count = item === "All" ? products.length : products.filter((p) => p.category === item).length;
            const active = filter === item;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={active}
                className={active ? "is-active" : ""}
                onClick={() => setFilter(item)}
              >
                {item}
                <span>{count}</span>
              </button>
            );
          })}
        </div>
        <p className="sh-tabs--count">
          Showing {shown.length} {shown.length === 1 ? "product" : "products"}
        </p>
      </div>

      <div className="sh-grid">
        {shown.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </>
  );
}
