"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import Fade from "embla-carousel-fade";

// Placeholder "photo" slides — warm gradients + captions marking where real
// program photos will go. Swap each for an <img> once photos are available.
const PHOTOS = [
  { icon: "🎨", caption: "Creative arts sessions", grad: "linear-gradient(135deg, #D4844A 0%, #C4733A 100%)" },
  { icon: "🚌", caption: "Community outings", grad: "linear-gradient(135deg, #4A7A9B 0%, #3A6A8B 100%)" },
  { icon: "🎵", caption: "Music and movement", grad: "linear-gradient(135deg, #6B5B95 0%, #574a7d 100%)" },
  { icon: "🤝", caption: "Friendship and connection", grad: "linear-gradient(135deg, #4A7C59 0%, #2D5A3E 100%)" },
  { icon: "🌟", caption: "Celebrating every person", grad: "linear-gradient(135deg, #C4614A 0%, #a84f3b 100%)" },
];

export function PhotoSlideshow() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 4500, stopOnInteraction: false }),
    Fade(),
  ]);
  const [selected, setSelected] = useState(0);

  const onSelect = useCallback(() => {
    if (emblaApi) setSelected(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <div style={{ position: "relative", height: "100%", width: "100%" }}>
      <div style={{ overflow: "hidden", height: "100%" }} ref={emblaRef}>
        <div style={{ display: "flex", height: "100%" }}>
          {PHOTOS.map((p) => (
            <div
              key={p.caption}
              style={{
                flex: "0 0 100%",
                minWidth: 0,
                height: "100%",
                background: p.grad,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 16,
                position: "relative",
                padding: 24,
              }}
            >
              <span style={{ fontSize: 72 }}>{p.icon}</span>
              <span
                style={{
                  fontSize: 18,
                  fontWeight: 700,
                  color: "white",
                  textAlign: "center",
                }}
              >
                {p.caption}
              </span>
              <span
                style={{
                  position: "absolute",
                  top: 16,
                  right: 16,
                  background: "rgba(0,0,0,0.25)",
                  color: "rgba(255,255,255,0.9)",
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  padding: "5px 12px",
                  borderRadius: 9999,
                }}
              >
                📷 Photo
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Dots */}
      <div
        style={{
          position: "absolute",
          bottom: 18,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 10,
        }}
      >
        {PHOTOS.map((_, i) => (
          <button
            key={i}
            aria-label={`Photo ${i + 1}`}
            onClick={() => emblaApi && emblaApi.scrollTo(i)}
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              padding: 0,
              cursor: "pointer",
              background: i === selected ? "white" : "transparent",
              border: "1.5px solid white",
            }}
          />
        ))}
      </div>
    </div>
  );
}
