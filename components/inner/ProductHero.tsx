import Link from "next/link";
import JsonLd from "../JsonLd";
import { breadcrumbSchema } from "@/lib/seo";
import { CONTACT } from "@/lib/site";
import type { Product } from "@/lib/products";

/** Product page hero: header-aligned rounded photo card in brand tint with title, buttons and key figures. */
export default function ProductHero({ product, enquireHref }: { product: Product; enquireHref: string }) {
  const crumbs = [{ label: "Products", href: "/products" }, { label: product.name }];

  // Keep a dash with the word before it, and "IS 4985" on one line
  const title = product.h1.replace(" — ", "\u00a0— ").replace(/IS (\d)/g, "IS\u00a0$1");

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <div className="sh-hero--wrap">
        <header className="sh-hero">
          <img className="sh-hero--photo" src={product.heroImage} alt={product.heroAlt} width="1600" height="900" fetchPriority="high" />
          <div className="sh-hero--cont">
            <h1>{title}</h1>
            <p className="sh-hero--lead">{product.tagline}</p>
            <div className="sh-actions">
              <Link href={enquireHref} className="ip-btn sh-hero--main">
                {product.b2bEnquiry ? "Become a Dealer" : "Enquire Now"}
              </Link>
              <a href={CONTACT.tollFreeHref} className="ip-btn ip-btn--ghost">
                Call {CONTACT.tollFree}
              </a>
            </div>
            {product.stats && (
              <ul className="sh-stats">
                {product.stats.map((stat) => (
                  <li key={stat.label}>
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </header>
      </div>
    </>
  );
}
