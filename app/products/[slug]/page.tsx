import Link from "next/link";
import { notFound } from "next/navigation";
import SiteLayout from "@/components/SiteLayout";
import ProductGallery from "@/components/ProductGallery";
import ContactForm from "@/components/ContactForm";
import ApprovalsStrip, { IsiMarkBadge } from "@/components/inner/ApprovalsStrip";
import ProductCard from "@/components/inner/ProductCard";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, productSchema } from "@/lib/seo";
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

function FeatureIcon({ index }: { index: number }) {
  const icons = [
    /* Layers */
    <svg key="0" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>,
    /* Shield Check */
    <svg key="1" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>,
    /* Award */
    <svg key="2" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="8" r="6" />
      <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
    </svg>,
    /* Sliders / Specs */
    <svg key="3" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="4" x2="4" y1="21" y2="14" />
      <line x1="4" x2="4" y1="10" y2="3" />
      <line x1="12" x2="12" y1="21" y2="12" />
      <line x1="12" x2="12" y1="8" y2="3" />
      <line x1="20" x2="20" y1="21" y2="16" />
      <line x1="20" x2="20" y1="12" y2="3" />
      <line x1="2" x2="6" y1="14" y2="14" />
      <line x1="10" x2="14" y1="8" y2="8" />
      <line x1="18" x2="22" y1="16" y2="16" />
    </svg>,
    /* Sparkles / Precision */
    <svg key="4" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M3 9h18" />
      <path d="M9 21V9" />
    </svg>,
    /* Factory / Building */
    <svg key="5" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
    </svg>,
  ];
  return icons[index % icons.length];
}

function renderShadeCell(text: string) {
  const parts = text.split(",").map((s) => s.trim());
  const hasColors = parts.some((p) => p in SWATCH_COLORS);
  if (!hasColors) return text;
  return (
    <div className="sh-swatches">
      {parts.map((part) => (
        <span key={part} className="sh-swatch">
          {SWATCH_COLORS[part] && (
            <span
              className="sh-swatch--dot"
              style={{ backgroundColor: SWATCH_COLORS[part] }}
              aria-hidden="true"
            />
          )}
          <span>{part}</span>
        </span>
      ))}
    </div>
  );
}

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
  const crumbs = [{ label: "Products", href: "/products" }, { label: product.name }];
  const hasHighlights = Boolean(product.highlights && product.highlights.length > 0);
  const hasMiddleBand = Boolean(product.visualTypes || product.extraTable);

  return (
    <SiteLayout variant="inner">
      <div className="sh-page">
        <JsonLd data={[productSchema(product), breadcrumbSchema(crumbs)]} />

        {/* Minimal shadcn product header */}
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
                <li>
                  <Link href="/products">Products</Link>
                  <svg className="sh-crumb--sep" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </li>
                <li aria-current="page">{product.name}</li>
              </ol>
            </nav>

            <div className="sh-badges">
              <span className="sh-badge sh-badge--secondary">{product.category}</span>
              {product.isiMark && (
                <IsiMarkBadge standard={product.isiMark.standard} note={product.isiMark.note} />
              )}
              {product.statusNote && (
                <span className="sh-badge sh-badge--amber">{product.statusNote}</span>
              )}
            </div>

            <h1>{product.h1}</h1>
            <p className="sh-header--lead">{product.tagline}</p>
          </div>
        </header>

        {/* Hero split: Gallery + Actions & Technical Spec Table Card */}
        <div className="sh-pd">
          <div className="sh-wrap">
            <div className="sh-pd--grid">
              <ProductGallery images={[{ src: product.image, alt: product.imageAlt }, ...(product.gallery ?? [])]} />

              <div className="sh-pd--side">
                {product.approvalsLine && (
                  <div className="sh-alert" role="note">
                    <svg className="sh-alert--icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <strong>{product.approvalsLine}</strong>
                  </div>
                )}

                <div className="sh-actions">
                  <Link href={enquireHref} className="sh-btn sh-btn--primary">
                    <span>{product.b2bEnquiry ? "Become a Dealer / Fabricator" : "Enquire Now"}</span>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </Link>
                  <a href={CONTACT.tollFreeHref} className="sh-btn sh-btn--outline">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                    <span>{CONTACT.tollFree}</span>
                  </a>
                </div>

                <div className="sh-card">
                  <div className="sh-card--head">
                    <span className="sh-card--head-title">Technical Specifications</span>
                    <span className="sh-card--head-meta">SBM Gold · Siliguri</span>
                  </div>
                  <table className="sh-spec-table" aria-label={`${product.name} specifications`}>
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
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Real-logo government approvals & BIS/ISI strip */}
        <ApprovalsStrip items={product.approvals} />

        {/* Overview + Key Highlights */}
        <section className="sh-section">
          <div className="sh-wrap">
            <div className="sh-section--head">
              <span className="sh-eyebrow">Overview</span>
              <h2>Built for Indian performance standards</h2>
            </div>

            <div className={`sh-overview--grid${hasHighlights ? "" : " is-single"}`}>
              <div>
                <div className="sh-prose">
                  {product.overview.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                {!product.visualTypes && (
                  <div className="sh-tags-block">
                    <p className="sh-tags-block--title">{product.range.title}</p>
                    <ul className="sh-tags">
                      {product.range.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {hasHighlights && product.highlights && (
                <div className="sh-checklist">
                  <p className="sh-checklist--title">Key Highlights</p>
                  <ul>
                    {product.highlights.map((point) => (
                      <li key={point}>
                        <svg className="sh-checklist--icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                          <polyline points="22 4 12 14.01 9 11.01" />
                        </svg>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Visual Window & Door Types (on /products/upvc-windows-doors) */}
        {product.visualTypes && (
          <section className="sh-section sh-section--muted">
            <div className="sh-wrap">
              <div className="sh-section--head">
                <span className="sh-eyebrow">Configurations</span>
                <h2>{product.visualTypes.title}</h2>
                {product.visualTypes.lead && <p>{product.visualTypes.lead}</p>}
              </div>

              <div className="sh-vtypes">
                {product.visualTypes.items.map((item) => (
                  <article key={item.title} className="sh-vtype">
                    <div className="sh-vtype--img">
                      <img
                        src={item.image}
                        alt={item.alt}
                        width="900"
                        height="600"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="sh-vtype--body">
                      <h3>{item.title}</h3>
                      <p>{item.detail}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Finishes Table with colour swatches (on /products/upvc-profiles) */}
        {product.extraTable && (
          <section className="sh-section sh-section--muted">
            <div className="sh-wrap">
              <div className="sh-section--head">
                <span className="sh-eyebrow">Finishes</span>
                <h2>{product.extraTable.title}</h2>
                {product.extraTable.lead && <p>{product.extraTable.lead}</p>}
              </div>

              <div className="sh-table-card">
                <table className="sh-data-table">
                  <thead>
                    <tr>
                      <th scope="col">{product.extraTable.columns[0]}</th>
                      <th scope="col">{product.extraTable.columns[1]}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {product.extraTable.rows.map((row) => (
                      <tr key={row.col1}>
                        <th scope="row">{row.col1}</th>
                        <td>{renderShadeCell(row.col2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {/* Key Features */}
        <section className={`sh-section${hasMiddleBand ? "" : " sh-section--muted"}`}>
          <div className="sh-wrap">
            <div className="sh-section--head">
              <span className="sh-eyebrow">Advantages</span>
              <h2>Key features</h2>
            </div>

            <ul className="sh-features">
              {product.features.map((feature, i) => (
                <li key={feature.title} className="sh-feature">
                  <span className="sh-feature--icon">
                    <FeatureIcon index={i} />
                  </span>
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Dedicated B2B Dealer / Fabricator Enquiry (on /products/upvc-profiles) */}
        {product.b2bEnquiry && (
          <section id="dealer-enquiry" className="sh-section sh-section--muted">
            <div className="sh-wrap">
              <div className="sh-section--head">
                <span className="sh-eyebrow">B2B Supply</span>
                <h2>{product.b2bEnquiry.title}</h2>
                <p>{product.b2bEnquiry.lead}</p>
              </div>

              <div className="sh-b2b">
                <ContactForm topic="partner" defaultProduct={product.name} />

                <aside className="sh-b2b--side">
                  <div className="sh-b2b--dark">
                    <p className="sh-b2b--kicker">Direct B2B Desk</p>
                    <h3>Talk directly to our Siliguri dealer &amp; fabricator team.</h3>
                    <div className="sh-actions">
                      <a href={CONTACT.tollFreeHref} className="sh-btn sh-btn--light">
                        {CONTACT.tollFree}
                      </a>
                      {waUrl && (
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="sh-btn sh-btn--wa"
                        >
                          WhatsApp {CONTACT.whatsappDisplay || "Us"}
                        </a>
                      )}
                    </div>
                  </div>
                  <div className="sh-b2b--light">
                    <p className="sh-b2b--kicker">Email enquiries</p>
                    <a href={`mailto:${CONTACT.email}`} className="sh-b2b--mail">
                      {CONTACT.email}
                    </a>
                    <p className="sh-b2b--note">
                      Per-kg B2B uPVC profile supply under SBM Gold &amp; Auresta from our Fulbari plant near Siliguri.
                    </p>
                  </div>
                </aside>
              </div>
            </div>
          </section>
        )}

        {/* Related Products */}
        <section
          id="more-products"
          className={`sh-section${product.b2bEnquiry ? "" : hasMiddleBand ? " sh-section--muted" : ""}`}
        >
          <div className="sh-wrap">
            <div className="sh-section--head">
              <span className="sh-eyebrow">Explore More</span>
              <h2>Related products</h2>
            </div>

            <div className="sh-grid">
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
