"use client";
import { useState } from "react";
export function ProductGallery({
  name,
  images,
}: {
  name: string;
  images: { src: string }[];
}) {
  const [active, setActive] = useState(0);
  return (
    <div className="detail-gallery">
      <div className="detail-main-image">
        <img
          key={images[active]?.src}
          src={images[active]?.src}
          alt={`${name} — view ${active + 1}`}
          width="760"
          height="760"
          fetchPriority="high"
        />
      </div>
      {images.length > 1 && (
        <div className="detail-thumbnails" aria-label={`${name} images`}>
          {images.map((i, n) => (
            <button
              type="button"
              key={i.src}
              aria-label={`Show product image ${n + 1}`}
              aria-pressed={n === active}
              onClick={() => setActive(n)}
            >
              <img src={i.src} alt="" width="90" height="90" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
