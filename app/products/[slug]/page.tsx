import Link from "next/link";
import { notFound } from "next/navigation";
import SiteLayout from "@/components/SiteLayout";
import ProductGallery from "@/components/ProductGallery";
import ContactForm from "@/components/ContactForm";
import ApprovalsStrip from "@/components/inner/ApprovalsStrip";
import PageIntro from "@/components/inner/PageIntro";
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

  return (
    <SiteLayout variant="inner">
      <JsonLd data={productSchema(product)} />
      <PageIntro word={product.banner.word} title={product.h1} image={product.banner.image} crumbs={crumbs} />

      <div className="sh-page">
        <section className="sh-section" aria-label="Product summary">
          <div className="ip-wrap sh-pd">
            <ProductGallery images={[{ src: product.image, alt: product.imageAlt }, ...(product.gallery ?? [])]} />

            <div className="sh-pd--side">
              <p className="sh-pd--cat">{product.category}</p>
              <h2>{product.name}</h2>
              <p className="sh-pd--lead">{product.tagline}</p>

              {product.isiMark && (
                <div className="sh-note">
                  <img src="/images/approvals/isi-mark.svg" alt="ISI mark" width="40" height="30" />
                  <span>{product.isiMark.standard}, BIS licensed</span>
                </div>
              )}
              {product.statusNote && <div className="sh-note sh-note--dot">{product.statusNote}</div>}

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

              <div className="sh-actions">
                <Link href={enquireHref} className="ip-btn">
                  {product.b2bEnquiry ? "Become a Dealer" : "Enquire Now"}
                </Link>
                <a href={CONTACT.tollFreeHref} className="ip-btn ip-btn--ghost">
                  Call {CONTACT.tollFree}
                </a>
              </div>
            </div>
          </div>
        </section>

        <nav className="sh-nav" aria-label="On this page">
          <div className="ip-wrap">
            <a href="#overview">Overview</a>
            {product.visualTypes && <a href="#types">Types</a>}
            {product.extraTable && <a href="#finishes">Finishes</a>}
            <a href="#features">Features</a>
            <a href="#specifications">
              Spec<span className="sh-nav--long">ification</span>s
            </a>
            <a href="#more-products" className="sh-nav--related">
              Related products
            </a>
            <Link href={enquireHref}>
              Enquire<span className="sh-nav--long"> now</span>
            </Link>
          </div>
        </nav>

        <section id="overview" className="sh-section">
          <div className="ip-wrap sh-overview">
            <div className="sh-prose">
              <h2>Overview</h2>
              {product.overview.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {product.approvalsLine && (
                <p>
                  <strong>{product.approvalsLine}</strong>
                </p>
              )}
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

        {product.visualTypes && (
          <section id="types" className="sh-section">
            <div className="ip-wrap">
              <div className="sh-head">
                <h2>{product.visualTypes.title}</h2>
                {product.visualTypes.lead && <p>{product.visualTypes.lead}</p>}
              </div>
              <ul className="sh-types">
                {product.visualTypes.items.map((item) => (
                  <li key={item.title}>
                    <div className="sh-types--img">
                      <img src={item.image} alt={item.alt} width="900" height="600" loading="lazy" decoding="async" />
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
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
                <h2>{product.extraTable.title}</h2>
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

        <section id="features" className="sh-section">
          <div className="ip-wrap">
            <div className="sh-features">
              <div className="sh-features--img">
                <img src={product.featureImage} alt="" loading="lazy" decoding="async" />
              </div>
              <div className="sh-features--body">
                <h2>Key features</h2>
                <ul className={product.features.length < 4 ? "is-short" : undefined}>
                  {product.features.map((feature) => (
                    <li key={feature.title}>
                      <h3>{feature.title}</h3>
                      <p>{feature.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="specifications" className="sh-section sh-section--soft">
          <div className="ip-wrap sh-specs">
            <div className="sh-specs--intro">
              <h2>Specifications</h2>
              <p>Need a size, quantity or price for your project? Our Siliguri team can help.</p>
              <Link href={enquireHref} className="ip-btn">
                Get a quote
              </Link>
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
          </div>
        </section>

        {product.b2bEnquiry && (
          <section id="dealer-enquiry" className="sh-section sh-section--soft sh-section--join">
            <div className="ip-wrap">
              <div className="sh-head">
                <h2>{product.b2bEnquiry.title}</h2>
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
