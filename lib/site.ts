import type { Metadata } from "next";
import { products } from "./products";

export const SITE_URL = "https://www.sbmgold.com";

/** Full address of a page or file. Pages end in "/" because that is the address the server answers on. */
export function absoluteUrl(path = "/"): string {
  if (path.startsWith("http")) return path;
  const [pathname, hash] = path.split("?")[0].split("#");
  const isFile = /\.[a-z0-9]+$/i.test(pathname);
  const clean = isFile || pathname.endsWith("/") ? pathname : `${pathname}/`;
  return `${SITE_URL}${clean}${hash ? `#${hash}` : ""}`;
}

/** Picture shown when a page without its own photo is shared (1200 x 630). */
export const SHARE_IMAGE = {
  url: "/images/sbm/share-card.jpg",
  width: 1200,
  height: 630,
  alt: "Inside the SBM Gold uPVC and pipe manufacturing plant near Siliguri, West Bengal",
};

// Google Search Console: paste the "HTML tag" content value here, then publish and press Verify
export const GOOGLE_SITE_VERIFICATION: string = "";

export const CONTACT = {
  company: "SBM Pipe Industries Private Limited",
  address: "2nd Floor, Metro Plaza, SF Road, Siliguri, West Bengal, India – 734005",
  plantAddress: "Fulbari Industrial Area, near Siliguri, West Bengal",
  tollFree: "1800-8893-850",
  tollFreeHref: "tel:18008893850",
  // Set client WhatsApp digits with country code (e.g. "9198XXXXXXXX") once confirmed
  whatsapp: "",
  whatsappDisplay: "",
  email: "sbmpipeindustries@gmail.com",
  instagramHandle: "@sbmgold_",
  instagram: "https://www.instagram.com/sbmgold_",
  facebook: "https://www.facebook.com/share/1CuHz4UJRk/",
  linkedin: "https://www.linkedin.com/company/sbm-gold/",
  youtube: "https://youtube.com/@sbmgoldindia",
};

export function whatsappHref(message?: string): string | null {
  if (!CONTACT.whatsapp) return null;
  const digits = CONTACT.whatsapp.replace(/\D/g, "");
  if (!digits) return null;
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${digits}${text}`;
}

export type NavLink = { label: string; href: string };
export type NavGroup = NavLink & { key: string; children?: NavLink[] };

const productLinks: NavLink[] = products.map((p) => ({
  label: p.name,
  href: `/products/${p.slug}`,
}));

const PARTNER_INQUIRY = "/partner#inquiry";

// Only the main pages. Products keeps its dropdown so each product is one click away;
// Milestones and Company live on the About page, and Contact is the button beside the menu.
export const HEADER_NAV: NavGroup[] = [
  { key: "about", label: "About Us", href: "/about" },
  { key: "products", label: "Products", href: "/products", children: productLinks },
  { key: "partner", label: "Partner", href: "/partner" },
];

export const FOOTER_NAV: NavGroup[] = [
  {
    key: "about",
    label: "About Us",
    href: "/about",
    children: [
      { label: "Our Strengths", href: "/about#feature" },
      { label: "Colour Shades", href: "/products/upvc-profiles#finishes" },
      { label: "Certifications", href: "/about#quality" },
      { label: "Warranty", href: "/about#feature" },
      { label: "Company Overview", href: "/about#overview" },
    ],
  },
  { key: "products", label: "Products", href: "/products", children: productLinks },
  {
    key: "company",
    label: "Company",
    href: "/about#overview",
    children: [
      { label: "Overview", href: "/about#overview" },
      { label: "Our Team", href: "/about#company" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    key: "partner",
    label: "Partner",
    href: "/partner",
    children: [
      { label: "Become a Partner", href: "/partner" },
      { label: "Partner in India", href: "/partner#why" },
      { label: "Distributor Network", href: "/partner#types" },
      { label: "Partner Inquiry", href: PARTNER_INQUIRY },
      { label: "Contact Us", href: "/contact" },
    ],
  },
];

/** Page metadata with the canonical URL and share card pointing at the page itself. */
export function pageMetadata(
  title: string,
  description: string,
  path: string,
  image?: string,
  options: { type?: "website" | "article"; imageAlt?: string; exactTitle?: boolean } = {},
): Metadata {
  const fullTitle = options.exactTitle ? title : `${title} | SBM Gold`;
  const url = absoluteUrl(path);
  const images = image ? [{ url: image.split("?")[0], alt: options.imageAlt ?? fullTitle }] : [SHARE_IMAGE];
  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: "SBM GOLD",
      images,
      locale: "en_IN",
      type: options.type ?? "website",
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
  };
}
