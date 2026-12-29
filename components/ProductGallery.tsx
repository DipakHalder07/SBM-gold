"use client";

import { useState } from "react";

type GalleryImage = { src: string; alt: string };

export default function ProductGallery({ images }: { images: GalleryImage[] }) {
  const [active, setActive] = useState(0);
  const current = images[active] ?? images[0];
  const count = images.length;

  const step = (delta: number) => {
    setActive((prev) => (prev + delta + count) % count);
  };

  return (
    <div className="sh-gallery">
      <div className="sh-gallery--main">
        {current && (
          <img src={current.src} alt={current.alt || ""} width="796" height="532" fetchPriority="high" />
        )}
        {count > 1 && (
          <>
            <button
              type="button"
              className="sh-gallery--nav is-prev"
              aria-label="Previous photo"
              onClick={() => step(-1)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              className="sh-gallery--nav is-next"
              aria-label="Next photo"
              onClick={() => step(1)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
            <span className="sh-gallery--count" aria-live="polite">
              {active + 1} / {count}
            </span>
          </>
        )}
      </div>

      {count > 1 && (
        <ul className="sh-gallery--thumbs">
          {images.map((image, i) => (
            <li key={image.src}>
              <button
                type="button"
                className={i === active ? "active" : ""}
                aria-label={`Show photo ${i + 1}: ${image.alt}`}
                aria-pressed={i === active}
                onClick={() => setActive(i)}
              >
                <img src={image.src} alt={image.alt} width="160" height="107" decoding="async" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
