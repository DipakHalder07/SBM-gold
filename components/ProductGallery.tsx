"use client";

import { useState } from "react";

type GalleryImage = { src: string; alt: string };

export default function ProductGallery({ images }: { images: GalleryImage[] }) {
  const [active, setActive] = useState(0);
  const current = images[active] ?? images[0];
  const count = images.length;

  return (
    <div className="sh-gallery">
      <div className="sh-gallery--main">
        {/* The key makes a fresh picture for each photo, so the small-size list added at build never sticks to the old one */}
        {current && (
          <img
            key={current.src}
            src={current.src}
            alt={current.alt || ""}
            width="796"
            height="532"
            loading="lazy"
            decoding="async"
          />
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
                <img src={image.src} alt={image.alt} width="160" height="107" loading="lazy" decoding="async" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
