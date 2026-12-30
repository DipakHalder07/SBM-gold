import Link from "next/link";
import JsonLd from "../JsonLd";
import { getPostsForProduct } from "@/lib/blog";
import { FAQS } from "@/lib/faqs";
import { faqSchema } from "@/lib/seo";

/** Common questions about a product, with links to the articles written about it. */
export default function ProductHelp({ slug }: { slug: string }) {
  const faqs = FAQS[slug];
  const guides = getPostsForProduct(slug);
  if (!faqs) return null;

  return (
    <section id="questions" className="sh-section">
      <JsonLd data={faqSchema(faqs)} />
      <div className="ip-wrap">
        <div className="sh-head">
          <h2>Common questions</h2>
        </div>
        <div className={`pg-help ${guides.length ? "has-guides" : ""}`}>
          <div className="pg-faq">
            {faqs.map((faq, i) => (
              <details key={faq.q} open={i === 0}>
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
          {guides.length > 0 && (
            <aside className="pg-guides">
              <h3>Helpful guides</h3>
              <ul>
                {guides.map((post) => (
                  <li key={post.slug}>
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </div>
      </div>
    </section>
  );
}
