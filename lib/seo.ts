/**
 * Structured data (schema.org JSON-LD) so search engines understand the business,
 * its products, articles and where each page sits in the site.
 * Only facts that are on the site are used here: no prices, ratings or dates are made up.
 */
import { absoluteUrl as abs, CONTACT, SHARE_IMAGE, SITE_URL } from "./site";
import type { Product } from "./products";
import { publishedDate, type BlogPost } from "./blog";
import type { Faq } from "./faqs";

const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;
const LOGO = `${SITE_URL}/images/logo/sbm-gold-logo.png`;

/** The company: a manufacturer with a head office, toll-free line and Instagram. */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    "@id": ORG_ID,
    name: "SBM GOLD",
    legalName: CONTACT.company,
    url: abs("/"),
    logo: LOGO,
    image: abs(SHARE_IMAGE.url),
    description:
      "Manufacturer of uPVC windows and doors, uPVC profiles (SBM Gold & Auresta), WPC door frames, IS 4984 HDPE pipes, IS 4985 uPVC pipes, ISI IS 12701 water tanks and wall putty in Siliguri, West Bengal.",
    email: CONTACT.email,
    telephone: "+91-1800-8893-850",
    address: {
      "@type": "PostalAddress",
      streetAddress: "2nd Floor, Metro Plaza, SF Road",
      addressLocality: "Siliguri",
      addressRegion: "West Bengal",
      postalCode: "734005",
      addressCountry: "IN",
    },
    areaServed: ["Siliguri", "North Bengal", "West Bengal", "North East India", "India"],
    knowsAbout: ["uPVC windows and doors", "uPVC profiles", "HDPE pipes", "uPVC pipes", "Water storage tanks", "WPC door frames", "Wall putty"],
    brand: [
      { "@type": "Brand", name: "SBM Gold" },
      { "@type": "Brand", name: "Auresta" },
    ],
    location: { "@type": "Place", name: "SBM Gold manufacturing plant", address: CONTACT.plantAddress },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+91-1800-8893-850",
        contactType: "customer service",
        contactOption: "TollFree",
        areaServed: "IN",
      },
    ],
    sameAs: [CONTACT.instagram, CONTACT.facebook, CONTACT.linkedin, CONTACT.youtube],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": SITE_ID,
    name: "SBM Gold",
    alternateName: ["SBM GOLD", "SBM Pipe Industries"],
    url: abs("/"),
    inLanguage: "en-IN",
    publisher: { "@id": ORG_ID },
  };
}

/** Breadcrumb trail; the last item is the current page, so it needs no link. */
export function breadcrumbSchema(crumbs: { label: string; href?: string }[]) {
  const items = [{ label: "Home", href: "/" }, ...crumbs];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.label,
      ...(crumb.href ? { item: abs(crumb.href) } : {}),
    })),
  };
}

export function productSchema(product: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": abs(`/products/${product.slug}#product`),
    name: product.h1,
    description: product.seoDescription,
    url: abs(`/products/${product.slug}`),
    image: [product.image, ...(product.gallery ?? []).map((g) => g.src)].map(abs),
    category: product.category,
    brand: { "@type": "Brand", name: "SBM GOLD" },
    manufacturer: { "@id": ORG_ID },
    additionalProperty: product.specs.map((spec) => ({
      "@type": "PropertyValue",
      name: spec.label,
      value: spec.value,
    })),
  };
}

export function articleSchema(post: BlogPost) {
  const url = abs(`/blog/${post.slug}`);
  const published = publishedDate(post);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: post.title,
    description: post.excerpt,
    image: abs(post.image),
    url,
    mainEntityOfPage: url,
    articleSection: post.category,
    inLanguage: "en-IN",
    ...(published ? { datePublished: published, dateModified: published } : {}),
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
  };
}

/** Questions and answers, exactly as they are shown on the page. */
export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

/** A list of links, used for the product range and the blog list. */
export function itemListSchema(name: string, items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      url: abs(item.path),
    })),
  };
}
