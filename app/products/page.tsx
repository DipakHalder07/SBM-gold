import SiteLayout from "@/components/SiteLayout";
import PageIntro from "@/components/inner/PageIntro";
import ProductBrowser from "@/components/inner/ProductBrowser";
import JsonLd from "@/components/JsonLd";
import { products } from "@/lib/products";
import { itemListSchema } from "@/lib/seo";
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
  return (
    <SiteLayout variant="inner">
      <JsonLd
        data={itemListSchema(
          "SBM GOLD products",
          products.map((p) => ({ name: p.name, path: `/products/${p.slug}` })),
        )}
      />
      <PageIntro
        word="Products"
        title="Our Product Range"
        image="/images/sbm/hero-products.jpg"
        crumbs={[{ label: "Products" }]}
      />

      <div className="sh-page">
        <section id="range" className="sh-section">
          <div className="ip-wrap">
            <div className="sh-head">
              <h2>Made in Siliguri, West Bengal</h2>
              <p>
                uPVC windows &amp; doors, B2B uPVC profiles (SBM Gold &amp; Auresta), WPC door frames, IS 4984 HDPE
                pipes, BIS-licensed IS 4985 uPVC pipes, ISI IS 12701 water tanks and wall putty.
              </p>
            </div>
            <ProductBrowser />
          </div>
        </section>

        <section className="sh-section sh-section--soft">
          <div className="ip-wrap">
            <div className="sh-head">
              <h2>Engineered at Fulbari, near Siliguri</h2>
            </div>
            <ul className="sh-kpis">
              {METRICS.map((item) => (
                <li key={item.label}>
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
