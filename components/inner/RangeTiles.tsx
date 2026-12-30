import Link from "next/link";
import { products } from "@/lib/products";

/** The whole product range as small photo tiles; a short last row stays centred. */
export default function RangeTiles() {
  return (
    <ul className="pg-range">
      {products.map((product) => (
        <li key={product.slug}>
          <Link href={`/products/${product.slug}`}>
            <span className="pg-range--img">
              <img loading="lazy" decoding="async" src={product.image} width="398" height="266" alt={product.imageAlt} />
            </span>
            <span className="pg-range--name">{product.name}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
