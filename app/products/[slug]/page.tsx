import Link from "next/link";
import { notFound } from "next/navigation";
import SiteLayout from "@/components/SiteLayout";
import ProductGallery from "@/components/ProductGallery";
import ContactForm from "@/components/ContactForm";
import ApprovalsStrip from "@/components/inner/ApprovalsStrip";
import ProductHero from "@/components/inner/ProductHero";
import ProductCard from "@/components/inner/ProductCard";
import JsonLd from "@/components/JsonLd";
import { productSchema } from "@/lib/seo";
import { getProduct, getRelated, products } from "@/lib/products";
import { CONTACT, pageMetadata, whatsappHref } from "@/lib/site";

type Props = { params: { slug: string } };

const SWATCH_COLORS: Record<string, string> = {
  "White (standard)": "#ffffff",
  Brown: "#6b4423",
  Black: "#18181b",
  Grey: "#71717a",
  "Golden Oak": "#b57434",
  "Dark Walnut": "#4a2c18",
  "Ultra Black": "#09090b",
};

function Check() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill="currentColor" />
      <path d="m7.5 12.3 3 3 6-6.4" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Titles are set in capitals; "uPVC" keeps its small u
const keepUpvc = (text: string) =>
  text.split(/(uPVC)/).map((part, i) =>
    part === "uPVC" ? (
      <span key={i} className="sh-asis">
        uPVC
      </span>
    ) : (
      part
    )
  );

export async function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export function generateMetadata({ params }: Props) {
  const product = getProduct(params.slug);
  if (!product) return {};
  return pageMetadata(product.seoTitle, product.seoDescription, `/products/${product.slug}`, product.image, {
    imageAlt: product.imageAlt,
    exactTitle: true,
  });
}

export default function ProductDetailPage({ params }: Props) {
  const product = getProduct(params.slug);
  if (!product) notFound();

  const enquireHref = product.b2bEnquiry ? "#dealer-enquiry" : `/contact?product=${product.slug}#inquiry`;
  const waUrl = whatsappHref(`Hi SBM Gold, I am interested in ${product.name} (${product.slug}) dealer / fabricator supply.`);

  return (
    <SiteLayout variant="inner">
      <JsonLd data={productSchema(product)} />

      <div className="sh-page">
        <ProductHero product={product} enquireHref={enquireHref} />

        <section id="overview" className="sh-section">
          <div className="ip-wrap">
            <div className="sh-overview">
              <div className="sh-prose">
                <h2>{keepUpvc(product.name)}</h2>
                {product.overview.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {product.approvalsLine && (
                  <p>
                    <strong>{product.approvalsLine}</strong>
                  </p>
                )}
                {product.isiMark && (
                  <div className="sh-note">
                    <img src="/images/approvals/isi-mark.svg" alt="ISI mark" width="40" height="30" />
                    <span>{product.isiMark.standard}, BIS licensed</span>
                  </div>
                )}
                {product.statusNote && <div className="sh-note sh-note--dot">{product.statusNote}</div>}
              </div>
              <ProductGallery images={[{ src: product.image, alt: product.imageAlt }, ...(product.gallery ?? [])]} />
            </div>

            <div className="sh-points">
              <h3>{product.highlights ? "Key highlights" : product.range.title}</h3>
              <ul>
                {(product.highlights ?? product.range.items).map((item) => (
                  <li key={item}>
                    <Check />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <ApprovalsStrip items={product.approvals} />

        <section id="features" className="sh-feat">
          <div className="sh-feat--band">
            <img src={product.featureImage} alt={product.featureAlt} loading="lazy" decoding="async" />
            <div className="ip-wrap">
              <p className="sh-feat--word" aria-hidden="true">
                Features
              </p>
              <h2>Why choose our {keepUpvc(product.name)}</h2>
            </div>
          </div>
          <div className="ip-wrap">
            <ol className="sh-feat--cards">
              {product.features.map((feature, i) => (
                <li key={feature.title}>
                  <span className="sh-num" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {product.visualTypes && (
          <section id="types" className="sh-section">
            <div className="ip-wrap">
              <div className="sh-head">
                <h2>{keepUpvc(product.visualTypes.title)}</h2>
                {product.visualTypes.lead && <p>{product.visualTypes.lead}</p>}
              </div>
              <ul className="sh-types">
                {product.visualTypes.items.map((item, i) => (
                  <li key={item.title}>
                    <div className="sh-types--img">
                      <img src={item.image} alt={item.alt} width="900" height="600" loading="lazy" decoding="async" />
                    </div>
                    <div className="sh-types--body">
                      <span className="sh-num" aria-hidden="true">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3>{item.title}</h3>
                      <p>{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {product.extraTable && (
          <section id="finishes" className="sh-section">
            <div className="ip-wrap">
              <div className="sh-head">
                <h2>{keepUpvc(product.extraTable.title)}</h2>
                {product.extraTable.lead && <p>{product.extraTable.lead}</p>}
              </div>
              <ul className="sh-finishes">
                {product.extraTable.rows.map((row) => (
                  <li key={row.col1}>
                    <h3>{row.col1}</h3>
                    <div className="sh-shades">
                      {row.col2.split(",").map((shade) => (
                        <div key={shade}>
                          <i style={{ backgroundColor: SWATCH_COLORS[shade.trim()] }} />
                          {shade.trim()}
                        </div>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section id="specifications" className="sh-section sh-section--soft">
          <div className="ip-wrap">
            <div className="sh-head">
              <h2>Specifications</h2>
            </div>
            <table className="sh-table" aria-label={`${product.name} specifications`}>
              <thead className="sh-sr-only">
                <tr>
                  <th scope="col">Specification</th>
                  <th scope="col">Detail</th>
                </tr>
              </thead>
              <tbody>
                {product.specs.map((spec) => (
                  <tr key={spec.label}>
                    <th scope="row">{spec.label}</th>
                    <td>{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="sh-specs--foot">
              <p>Need a size, quantity or price for your project? Our Siliguri team can help.</p>
              <Link href={enquireHref} className="ip-btn">
                Get a quote
              </Link>
            </div>
          </div>
        </section>

        {product.b2bEnquiry && (
          <section id="dealer-enquiry" className="sh-section sh-section--soft sh-section--join">
            <div className="ip-wrap">
              <div className="sh-head">
                <h2>{keepUpvc(product.b2bEnquiry.title)}</h2>
                <p>{product.b2bEnquiry.lead}</p>
              </div>
              <div className="sh-b2b">
                <ContactForm topic="partner" defaultProduct={product.name} />
                <aside className="sh-b2b--side">
                  <h3>Talk to our dealer &amp; fabricator team</h3>
                  <dl>
                    <dt>Toll free</dt>
                    <dd>
                      <a href={CONTACT.tollFreeHref}>{CONTACT.tollFree}</a>
                    </dd>
                    {waUrl && (
                      <>
                        <dt>WhatsApp</dt>
                        <dd>
                          <a href={waUrl} target="_blank" rel="noopener noreferrer">
                            {CONTACT.whatsappDisplay || "Message us"}
                          </a>
                        </dd>
                      </>
                    )}
                    <dt>Email</dt>
                    <dd>
                      <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                    </dd>
                  </dl>
                  <p>Per-kg uPVC profile supply under SBM Gold &amp; Auresta from our Fulbari plant near Siliguri.</p>
                </aside>
              </div>
            </div>
          </section>
        )}

        <section id="more-products" className="sh-section">
          <div className="ip-wrap">
            <div className="sh-head">
              <h2>Related products</h2>
            </div>
            <div className="sh-grid sh-grid--related">
              {getRelated(product).map((related) => (
                <ProductCard key={related.slug} product={related} />
              ))}
            </div>
          </div>
        </section>
      </div>
    </SiteLayout>
  );
}
