import Link from "next/link";
import SiteLayout from "@/components/SiteLayout";
import ProductBrowser from "@/components/inner/ProductBrowser";
import JsonLd from "@/components/JsonLd";
import { products } from "@/lib/products";
import { breadcrumbSchema, itemListSchema } from "@/lib/seo";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Products — uPVC Windows, uPVC Profiles, HDPE Pipes & Water Tanks",
  "SBM GOLD uPVC windows and doors, uPVC profiles (SBM Gold & Auresta), WPC door frames, IS 4984 HDPE pipes, IS 4985 uPVC pipes, ISI IS 12701 water tanks and wall putty made in Siliguri.",
  "/products",
);

const METRICS = [
  { value: "10+", label: "Years of extrusion expertise" },
  { value: "22,000 MT", label: "Annual manufacturing capacity" },
  { value: "2,25,000 sq ft", label: "Fulbari manufacturing plant" },
  { value: "300+", label: "Trusted dealers & partners" },
];

export default function ProductsPage() {
  const crumbs = [{ label: "Products" }];

  return (
    <SiteLayout variant="inner">
      <div className="sh-page">
        <JsonLd
          data={[
            itemListSchema(
              "SBM GOLD products",
              products.map((p) => ({ name: p.name, path: `/products/${p.slug}` })),
            ),
            breadcrumbSchema(crumbs),
          ]}
        />

        <header className="sh-header">
          <div className="sh-wrap">
            <nav className="sh-crumb" aria-label="Breadcrumb">
              <ol>
                <li>
                  <Link href="/">Home</Link>
                  <svg className="sh-crumb--sep" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </li>
                <li aria-current="page">Products</li>
              </ol>
            </nav>

            <div className="sh-badges">
              <span className="sh-badge sh-badge--brand">Made in Siliguri, West Bengal</span>
              <span className="sh-badge sh-badge--secondary">ISO &amp; BIS Certified</span>
            </div>

            <h1>Our Product Range</h1>
            <p className="sh-header--lead">
              uPVC windows &amp; doors, B2B uPVC profiles (SBM Gold &amp; Auresta), WPC door frames, IS 4984 HDPE pipes,
              BIS-licensed IS 4985 uPVC pipes, ISI IS 12701 water tanks and wall putty.
            </p>
          </div>
        </header>

        <section id="range" className="sh-section sh-section--muted">
          <div className="sh-wrap">
            <ProductBrowser />
          </div>
        </section>

        <section className="sh-section">
          <div className="sh-wrap">
            <div className="sh-section--head">
              <span className="sh-eyebrow">Manufacturing Scale</span>
              <h2>Engineered at Fulbari, near Siliguri</h2>
            </div>

            <ul className="sh-kpis">
              {METRICS.map((item) => (
                <li key={item.label} className="sh-kpi">
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </SiteLayout>
  );
}
