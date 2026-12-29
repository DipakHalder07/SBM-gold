import Link from "next/link";
import type { Product } from "@/lib/products";

const STANDARD_TAG: Record<string, string> = {
  "hdpe-pipes": "IS 4984 : 2016",
  "upvc-agri-pipes": "ISI · IS 4985",
  "water-tanks": "ISI · IS 12701",
  "upvc-profiles": "B2B · 32 Profiles",
  "upvc-windows-doors": "20-Yr Warranty",
  "wpc-door-frames": "100% Waterproof",
  "wall-putty": "White Cement",
};

/** Clean shadcn-style product card used on /products and related products. */
export default function ProductCard({ product }: { product: Product }) {
  const tag = STANDARD_TAG[product.slug];
  return (
    <Link href={`/products/${product.slug}`} className="sh-pcard">
      <span className="sh-pcard--img">
        <img loading="lazy" decoding="async" src={product.image} width="796" height="532" alt={product.imageAlt} />
      </span>
      <span className="sh-pcard--body">
        <span className="sh-pcard--top">
          <span className="sh-pcard--cat">{product.category}</span>
          {tag && <span className="sh-pcard--std">{tag}</span>}
        </span>
        <span className="sh-pcard--title">{product.name}</span>
        <span className="sh-pcard--desc">{product.short}</span>
        <span className="sh-pcard--foot">
          <span>View specifications</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </span>
      </span>
    </Link>
  );
}
