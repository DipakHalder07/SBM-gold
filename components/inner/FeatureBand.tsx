/** Maroon band with a diagonal photo and an outlined word, and numbered cards over its lower edge. */
export default function FeatureBand({
  id,
  word,
  title,
  image,
  imageAlt,
  items,
}: {
  id?: string;
  /** Large outlined word, e.g. "Features". */
  word: string;
  title: React.ReactNode;
  image: string;
  imageAlt: string;
  items: { title: string; text: string }[];
}) {
  return (
    <section id={id} className="sh-feat">
      <div className="sh-feat--band">
        <img src={image} alt={imageAlt} width="1200" height="800" loading="lazy" decoding="async" />
        <div className="ip-wrap">
          <p className="sh-feat--word" aria-hidden="true">
            {word}
          </p>
          <h2>{title}</h2>
        </div>
      </div>
      <div className="ip-wrap">
        <ol className={`sh-feat--cards ${items.length === 4 ? "is-four" : ""}`}>
          {items.map((item, i) => (
            <li key={item.title}>
              <span className="sh-num" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
