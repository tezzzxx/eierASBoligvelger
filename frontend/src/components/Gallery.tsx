import { useEffect, useRef, useState } from "react";
import type { GalleryImage } from "../images";
import "./Gallery.css";

interface Props {
  title: string;
  images: GalleryImage[];
  onClose: () => void;
}

export default function Gallery({ title, images, onClose }: Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const goTo = (i: number) => {
    const next = Math.max(0, Math.min(images.length - 1, i));
    const slide = trackRef.current?.children[next] as HTMLElement | undefined;
    slide?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
    setIndex(next);
  };

  // Lukk med Esc, bla med piltastene
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") goTo(index + 1);
      if (e.key === "ArrowLeft") goTo(index - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // Oppdater telleren når man sveiper
  const onScroll = () => {
    const el = trackRef.current;
    if (el) setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };

  return (
    <div className="gallery" role="dialog" aria-modal="true" aria-label={title}>
      <div className="gallery__top">
        <strong>{title}</strong>
        <button type="button" className="gallery__close" onClick={onClose} aria-label="Lukk">
          ✕
        </button>
      </div>

      <div className="gallery__track" ref={trackRef} onScroll={onScroll}>
        {images.map((img) => (
          <figure key={img.src} className="gallery__slide">
            <img
              src={img.src}
              alt={img.caption}
              onError={(e) => e.currentTarget.classList.add("is-missing")}
            />
            <figcaption>
              {img.caption} · <em>Illustrasjon</em>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="gallery__nav">
        <button type="button" onClick={() => goTo(index - 1)} disabled={index === 0} aria-label="Forrige bilde">
          ‹
        </button>
        <span>
          {index + 1} / {images.length}
        </span>
        <button
          type="button"
          onClick={() => goTo(index + 1)}
          disabled={index === images.length - 1}
          aria-label="Neste bilde"
        >
          ›
        </button>
      </div>
    </div>
  );
}
