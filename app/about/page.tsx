import Link from "next/link";
import SiteLayout from "@/components/SiteLayout";
import ApprovalsStrip from "@/components/inner/ApprovalsStrip";
import BlogCard from "@/components/inner/BlogCard";
import FeatureBand from "@/components/inner/FeatureBand";
import PageIntro from "@/components/inner/PageIntro";
import RangeTiles from "@/components/inner/RangeTiles";
import Stats from "@/components/inner/Stats";
import { posts } from "@/lib/blog";
import { COMPANY_APPROVALS } from "@/lib/products";
import { CONTACT, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "About Us: uPVC & Pipe Manufacturer in Siliguri",
  "SBM GOLD: 10+ years of extrusion expertise, a 2,25,000 sq ft plant in Siliguri, 22,000 MT a year and 300+ dealers. Our story, strengths and quality.",
  "/about",
  "/images/sbm/company-02.jpg",
);

const DIRECTIONS = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.address)}`;

const STRENGTHS = [
  {
    title: "First in North East India",
    text: "The first uPVC profile manufacturer in the region, and the first to make 450 mm HDPE pipe, in 2023.",
  },
  {
    title: "9 extrusion lines",
    text: "Our Fulbari plant near Siliguri is one of Eastern India's largest plastic processing units.",
  },
  {
    title: "In-house QC lab",
    text: "Raw material and finished products are tested in our own lab, with checks on every batch.",
  },
  {
    title: "Warranty you can rely on",
    text: "20 years on uPVC windows and doors, and 15 years on uPVC profiles.",
  },
  {
    title: "One complete range",
    text: "Windows, doors, profiles, pipes, water tanks and wall putty, all from one manufacturer.",
  },
  {
    title: "300+ dealers",
    text: "A growing network that brings SBM GOLD products to homes, farms and projects.",
  },
];

const QUALITY = [
  {
    title: "ISO certified quality",
    text: "Certified to ISO 9001:2015 and ISO 4427, with caliper and wall-thickness checks on every batch.",
    image: "/images/sbm/quality-01.jpg",
    alt: "SBM Gold quality inspector measuring a uPVC profile with a caliper",
  },
  {
    title: "Automated extrusion",
    text: "PLC-controlled lines hold every profile wall uniform, metre after metre.",
    image: "/images/sbm/quality-02.jpg",
    alt: "Control panel of an automated extrusion line at the SBM Gold plant",
  },
  {
    title: "Protective film",
    text: "Factory-applied film keeps profiles scratch-free from our plant to your site.",
    image: "/images/sbm/quality-03.jpg",
    alt: "Protective film being applied to a uPVC profile at SBM Gold",
  },
];

export default function AboutPage() {
  return (
    <SiteLayout variant="inner">
      <PageIntro
        word="About"
        title="From Pipes to Profiles"
        image="/images/sbm/company-04.jpg"
        crumbs={[{ label: "About Us" }]}
      />

      <div className="sh-page">
        <section id="overview" className="sh-section">
          <div id="company" className="ip-wrap pg-story">
            <div className="ip-company--media">
              <figure className="ip-company--main">
                <img src="/images/sbm/company-02.jpg" width="1200" height="896" alt="SBM GOLD headquarters building" />
                <figcaption>
                  <span>Headquarters</span>
                  Siliguri, West Bengal
                </figcaption>
              </figure>
              <figure className="ip-company--inset">
                <img
                  loading="lazy"
                  decoding="async"
                  src="/images/sbm/company-03.jpg"
                  width="1200"
                  height="884"
                  alt="The SBM GOLD team"
                />
                <figcaption>Our team</figcaption>
              </figure>
            </div>

            <div className="sh-prose">
              <h2>Made in Siliguri, built for Indian homes</h2>
              <p>
                From pipes and water tanks to uPVC profiles, SBM GOLD makes products for homes, farms, businesses and
                infrastructure across North Bengal and North East India.
              </p>
              <p>
                {CONTACT.company} manufactures at Fulbari, near Siliguri. We began with pipes and today also extrude
                our own window and door profiles under two brands, SBM Gold and Auresta.
              </p>
              <dl className="pg-facts">
                <div>
                  <dt>Head office</dt>
                  <dd>Metro Plaza, SF Road, Siliguri</dd>
                </div>
                <div>
                  <dt>Plant</dt>
                  <dd>Fulbari Industrial Area, near Siliguri</dd>
                </div>
                <div>
                  <dt>Certified</dt>
                  <dd>ISO 9001:2015, ISO 4427 and BIS</dd>
                </div>
              </dl>
              <div className="sh-actions">
                <Link href="/contact" className="ip-btn">
                  Contact Us
                </Link>
                <a href={DIRECTIONS} className="ip-btn ip-btn--ghost" target="_blank" rel="noopener noreferrer">
                  Get Directions
                </a>
              </div>
            </div>
          </div>
        </section>

        <Stats />

        <section className="sh-section">
          <div className="ip-wrap">
            <div className="sh-head">
              <h2>What we make</h2>
              <p>Seven product lines for building, water supply and farming.</p>
            </div>
            <RangeTiles />
          </div>
        </section>

        <FeatureBand
          id="feature"
          word="Strengths"
          title="Why people choose SBM GOLD"
          image="/images/sbm/emblem-05.jpg"
          imageAlt="SBM Gold team checking uPVC profiles on the production floor"
          items={STRENGTHS}
        />

        <section id="quality" className="sh-section sh-section--soft">
          <div className="ip-wrap">
            <div className="sh-head">
              <h2>Quality control</h2>
              <p>How we keep every length, frame and tank true to specification.</p>
            </div>
            <ul className="sh-types">
              {QUALITY.map((item) => (
                <li key={item.title}>
                  <div className="sh-types--img">
                    <img src={item.image} alt={item.alt} width="1200" height="800" loading="lazy" decoding="async" />
                  </div>
                  <div className="sh-types--body">
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <ApprovalsStrip items={COMPANY_APPROVALS} />

        <section id="blog" className="sh-section">
          <div className="ip-wrap">
            <div className="sh-head">
              <h2>From our blog</h2>
            </div>
            <div className="ip-tiles ip-tiles--three">
              {posts.slice(0, 3).map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
            <div className="pg-more">
              <Link href="/blog" className="ip-btn ip-btn--ghost">
                All articles
              </Link>
            </div>
          </div>
        </section>
      </div>
    </SiteLayout>
  );
}
