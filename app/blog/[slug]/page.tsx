import Link from "next/link";
import { notFound } from "next/navigation";
import SiteLayout from "@/components/SiteLayout";
import BlogCard from "@/components/inner/BlogCard";
import JsonLd from "@/components/JsonLd";
import { articleSchema, breadcrumbSchema } from "@/lib/seo";
import { getOtherPosts, getPost, posts, readingTime } from "@/lib/blog";
import { getProduct } from "@/lib/products";
import { CONTACT, pageMetadata } from "@/lib/site";

type Props = { params: { slug: string } };

// "PN 6 (6 bar): Well suited to..." shows the part before the colon in bold
function withBoldLabel(item: string) {
  const at = item.indexOf(": ");
  if (at < 1 || at > 70) return item;
  return (
    <>
      <strong>{item.slice(0, at + 1)}</strong>
      {item.slice(at + 1)}
    </>
  );
}

// dynamicParams is not needed with static export + generateStaticParams

export async function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: Props) {
  const post = getPost(params.slug);
  if (!post) return {};
  return pageMetadata(post.seoTitle ?? post.title, post.excerpt, `/blog/${post.slug}`, post.image, {
    type: "article",
    imageAlt: post.imageAlt,
  });
}

export default function BlogPostPage({ params }: Props) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const product = getProduct(post.product);

  return (
    <SiteLayout variant="inner">
      <JsonLd data={articleSchema(post)} />
      <JsonLd data={breadcrumbSchema([{ label: "Blog", href: "/blog" }, { label: post.title }])} />

      <div className="sh-page">
        <div className="sh-hero--wrap">
          <header className="sh-hero pg-arthero">
            <img className="sh-hero--photo" src={post.image} alt={post.imageAlt} width="1600" height="900" fetchPriority="high" />
            <div className="sh-hero--cont">
              <Link href="/blog" className="pg-arthero--back">
                All articles
              </Link>
              <h1>{post.title.replace(/PN (\d)/g, "PN\u00a0$1").replace(" — ", "\u00a0— ")}</h1>
              <p className="pg-arthero--meta">
                <span>{post.category}</span>
                <span>{readingTime(post)}</span>
              </p>
            </div>
          </header>
        </div>

        <div className="ip-wrap pg-article">
          <article className="ip-article--body">
            <p className="ip-article--lead">{post.excerpt}</p>
            {post.body.map((block, i) => {
              if (block.type === "h2") return <h2 key={i}>{block.text}</h2>;
              if (block.type === "ul") {
                return (
                  <ul key={i}>
                    {block.items.map((item) => (
                      <li key={item}>{withBoldLabel(item)}</li>
                    ))}
                  </ul>
                );
              }
              return <p key={i}>{block.text}</p>;
            })}
          </article>

          {/* the product this article is about, with the next step */}
          <aside className="pg-article--side">
            {product && (
              <div className="pg-article--product">
                <img loading="lazy" decoding="async" src={product.image} width="398" height="266" alt={product.imageAlt} />
                <div>
                  <p className="pg-article--kicker">Related product</p>
                  <p className="pg-article--name">{product.name}</p>
                  <Link href={`/products/${product.slug}`} className="ip-btn">
                    View Product
                  </Link>
                  <Link href={`/contact?product=${product.slug}#inquiry`} className="ip-link">
                    Enquire now
                  </Link>
                </div>
              </div>
            )}
            <div className="pg-article--help">
              <p>Have a question about your project?</p>
              <a href={CONTACT.tollFreeHref}>{CONTACT.tollFree}</a>
              <span>Toll free</span>
            </div>
          </aside>
        </div>

        <section className="sh-section sh-section--soft">
          <div className="ip-wrap">
            <div className="sh-head">
              <h2>More articles</h2>
            </div>
            <div className="ip-tiles ip-tiles--three">
              {getOtherPosts(post).map((other) => (
                <BlogCard key={other.slug} post={other} />
              ))}
            </div>
          </div>
        </section>
      </div>
    </SiteLayout>
  );
}
