import Link from "next/link";

const OVERVIEW_STATS = [
  { value: "2,25,000 sq ft", label: "Modern Facility" },
  { value: "22,000 MT", label: "Annual Capacity" },
  { value: "300+", label: "Trusted Dealers" },
];

export default function Company() {
  return (
    <section id="company" className="home_company scroll_active">
      <div className="ttl-en">
        <img
          loading="lazy"
          decoding="async"
          src="/theme/images/top/company-ttl.svg"
          width="926"
          height="170"
          className="anime-fade-rgt img-specif"
          alt="Company"
        />
      </div>

      <div className="contarea">
        <article className="company-overview-card">
          <div className="company-overview-media">
            <img
              loading="lazy"
              decoding="async"
              src="/images/sbm/company-02.jpg"
              width="1200"
              height="896"
              className="img-cover"
              alt="SBM GOLD Headquarters in Siliguri"
            />
          </div>

          <div className="company-overview-body">
            <p className="company-overview-eyebrow font-en">
              ABOUT &middot; DREAMS &middot; DEDICATION &middot; GROWTH
            </p>
            <h3 className="company-overview-ttl font-en">Company Overview</h3>
            <p className="company-overview-lead">
              Built in Siliguri by a dedicated team with German extrusion technology — delivering ISO &amp; BIS certified quality from our plant to homes across India.
            </p>

            <dl className="company-overview-stats">
              {OVERVIEW_STATS.map((stat) => (
                <div key={stat.label} className="company-overview-stat">
                  <dt className="company-overview-stat-label">{stat.label}</dt>
                  <dd className="company-overview-stat-val font-en">{stat.value}</dd>
                </div>
              ))}
            </dl>

            <div className="company-overview-actions">
              <Link href="/about#overview" className="company-overview-cta">
                <span>Explore About Us</span>
                <span className="company-overview-cta-arrow" aria-hidden="true">
                  &rsaquo;
                </span>
              </Link>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
