import Link from "next/link";
import SiteLayout from "@/components/SiteLayout";
import ContactForm from "@/components/ContactForm";
import FeatureBand from "@/components/inner/FeatureBand";
import PageIntro from "@/components/inner/PageIntro";
import RangeTiles from "@/components/inner/RangeTiles";
import Stats from "@/components/inner/Stats";
import { CONTACT, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Become a uPVC & Pipe Dealer or Distributor",
  "Become an SBM GOLD distributor, dealer or project partner and sell uPVC, WPC, pipes, water tanks and wall putty across Eastern India.",
  "/partner",
  "/images/sbm/gallery-06.jpg?v=5",
);

const PARTNER_TYPES = [
  {
    title: "Authorized distributor",
    text: "Carry SBM GOLD products in your region and grow alongside our dealer network.",
    image: "/images/sbm/hero-desktop-thumb.jpg",
    alt: "Finished uPVC profiles stacked for dispatch in the SBM Gold warehouse",
  },
  {
    title: "Dealer",
    text: "Offer SBM GOLD products to the builders and homeowners in your area.",
    image: "/images/sbm/hero-products.jpg",
    alt: "SBM Gold pipes, water tank, wall putty, profiles and windows on display",
  },
  {
    title: "Project partner",
    text: "Use SBM GOLD products on your building and infrastructure projects, with support from our team.",
    image: "/images/sbm/gallery-01.jpg",
    alt: "Modern two-storey home with large windows beside a pool",
  },
];

const BENEFITS = [
  {
    title: "High-margin product lines",
    text: "Build your business on a range that covers uPVC, WPC, pipes, water tanks and wall putty.",
  },
  {
    title: "Certified reliability",
    text: "Sell products backed by ISO and BIS certified quality, with checks on every batch.",
  },
  {
    title: "State-of-the-art extrusion",
    text: "Automated, PLC-controlled lines at our 2,25,000 sq ft facility, with a capacity of 22,000 MT a year.",
  },
  {
    title: "Technical and marketing support",
    text: "Get dedicated technical and marketing support from the SBM GOLD team.",
  },
];

const STEPS = [
  {
    title: "Send an inquiry",
    text: "Tell us about your business, your location and the products you are interested in.",
  },
  {
    title: "Talk to our team",
    text: "We will get in touch to understand your business and answer your questions.",
  },
  {
    title: "Get started",
    text: "Once we have agreed the details, we will help you get set up with products and support.",
  },
];

export default function PartnerPage() {
  return (
    <SiteLayout variant="inner" footCta={false}>
      <PageIntro
        word="Partner"
        title="Grow With SBM GOLD"
        image="/images/sbm/gallery-06.jpg?v=5"
        crumbs={[{ label: "Become a Partner" }]}
      />

      <div className="sh-page">
        <section id="types" className="sh-section">
          <div className="ip-wrap">
            <div className="sh-head">
              <h2>Ways to partner</h2>
              <p>Sell or build with uPVC windows and doors, WPC door frames, pipes, water tanks and wall putty.</p>
            </div>
            <ul className="sh-types pg-ways">
              {PARTNER_TYPES.map((type, i) => (
                <li key={type.title}>
                  <div className="sh-types--img">
                    <img src={type.image} alt={type.alt} width="900" height="600" loading="lazy" decoding="async" />
                  </div>
                  <div className="sh-types--body">
                    <span className="sh-num" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3>{type.title}</h3>
                    <p>{type.text}</p>
                    <Link href="#inquiry" className="ip-link">
                      Apply now
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <FeatureBand
          id="why"
          word="Benefits"
          title="Why partner with us"
          image="/images/sbm/gallery-05.jpg"
          imageAlt="SBM Gold team working on uPVC profiles at the plant near Siliguri"
          items={BENEFITS}
        />

        <section className="sh-section">
          <div className="ip-wrap">
            <div className="sh-head">
              <h2>What you can offer</h2>
              <p>One partnership, the full SBM GOLD range for your customers.</p>
            </div>
            <RangeTiles />
          </div>
        </section>

        <Stats />

        <section className="sh-section">
          <div className="ip-wrap">
            <div className="sh-head">
              <h2>How it works</h2>
            </div>
            <ol className="pg-steps">
              {STEPS.map((step, i) => (
                <li key={step.title}>
                  <span className="sh-num" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="inquiry" className="sh-section sh-section--soft pg-last">
          <div className="ip-wrap">
            <div className="sh-head">
              <h2>Partner inquiry</h2>
              <p>Tell us about your business and where you are based. Our team will get back to you.</p>
            </div>
            <div className="sh-b2b">
              <ContactForm topic="partner" />
              <aside className="sh-b2b--side">
                <h3>Prefer to talk to our partner team?</h3>
                <dl>
                  <dt>Toll free</dt>
                  <dd>
                    <a href={CONTACT.tollFreeHref}>{CONTACT.tollFree}</a>
                  </dd>
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                  </dd>
                  <dt>Head office</dt>
                  <dd>{CONTACT.address}</dd>
                </dl>
              </aside>
            </div>
          </div>
        </section>
      </div>
    </SiteLayout>
  );
}
