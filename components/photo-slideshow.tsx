"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import Fade from "embla-carousel-fade";

type Art = "palette" | "road" | "waves" | "friends" | "star";

const PHOTOS: { name: string; grad: string; art: Art }[] = [
  { name: "Creative Arts", grad: "linear-gradient(135deg, #D4844A, #C4733A)", art: "palette" },
  { name: "Community Outings", grad: "linear-gradient(135deg, #4A7C59, #2D5A3E)", art: "road" },
  { name: "Music and Movement", grad: "linear-gradient(135deg, #4A7A9B, #3A6A8B)", art: "waves" },
  { name: "Friendship", grad: "linear-gradient(135deg, #6B5B95, #5A4A84)", art: "friends" },
  { name: "Celebrating Every Person", grad: "linear-gradient(135deg, #C4614A, #B4513A)", art: "star" },
];

const W = "rgba(255,255,255,0.9)";
const W6 = "rgba(255,255,255,0.6)";
const W3 = "rgba(255,255,255,0.35)";

function Illustration({ art }: { art: Art }) {
  const box: React.CSSProperties = { position: "relative", width: 180, height: 150 };

  if (art === "palette") {
    // overlapping circles like a paint palette
    const dots: [number, number, number, string][] = [
      [40, 30, 62, W],
      [96, 24, 52, "rgba(255,255,255,0.55)"],
      [30, 82, 50, "rgba(255,255,255,0.45)"],
      [92, 78, 66, "rgba(255,255,255,0.7)"],
    ];
    return (
      <div style={box}>
        {dots.map(([x, y, d, c], i) => (
          <span
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: d,
              height: d,
              borderRadius: "50%",
              background: c,
            }}
          />
        ))}
      </div>
    );
  }

  if (art === "road") {
    return (
      <div style={box}>
        {/* sun */}
        <span
          style={{
            position: "absolute",
            top: 8,
            left: "50%",
            transform: "translateX(-50%)",
            width: 46,
            height: 46,
            borderRadius: "50%",
            background: W,
          }}
        />
        {/* road (perspective trapezoid) */}
        <span
          style={{
            position: "absolute",
            bottom: 0,
            left: "50%",
            transform: "translateX(-50%)",
            width: 150,
            height: 84,
            background: W3,
            clipPath: "polygon(38% 0, 62% 0, 100% 100%, 0 100%)",
          }}
        />
        {/* dashed center line */}
        <span
          style={{
            position: "absolute",
            bottom: 0,
            left: "50%",
            transform: "translateX(-50%)",
            width: 6,
            height: 84,
            background: `repeating-linear-gradient(${W} 0 12px, transparent 12px 24px)`,
          }}
        />
      </div>
    );
  }

  if (art === "waves") {
    // equalizer / sound wave bars
    const heights = [40, 78, 54, 100, 62, 88, 44];
    return (
      <div style={{ ...box, display: "flex", alignItems: "center", justifyContent: "center", gap: 9 }}>
        {heights.map((h, i) => (
          <span
            key={i}
            style={{
              width: 12,
              height: h,
              borderRadius: 8,
              background: i % 2 ? W6 : W,
            }}
          />
        ))}
      </div>
    );
  }

  if (art === "friends") {
    return (
      <div style={box}>
        <span
          style={{
            position: "absolute",
            top: 30,
            left: 24,
            width: 92,
            height: 92,
            borderRadius: "50%",
            background: W6,
          }}
        />
        <span
          style={{
            position: "absolute",
            top: 30,
            left: 66,
            width: 92,
            height: 92,
            borderRadius: "50%",
            background: W3,
            border: `3px solid ${W}`,
          }}
        />
      </div>
    );
  }

  // star burst via clip-path
  return (
    <div style={{ ...box, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <span
        style={{
          width: 130,
          height: 130,
          background: W,
          clipPath:
            "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)",
        }}
      />
    </div>
  );
}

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
              key={p.name}
              style={{
                flex: "0 0 100%",
                minWidth: 0,
                height: "100%",
                background: p.grad,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 24,
                position: "relative",
                padding: 24,
              }}
            >
              <Illustration art={p.art} />
              <span style={{ fontSize: 24, fontWeight: 800, color: "white", textAlign: "center", letterSpacing: "-0.01em" }}>
                {p.name}
              </span>
              <span
                style={{
                  position: "absolute",
                  bottom: 44,
                  fontSize: 12,
                  color: "rgba(255,255,255,0.72)",
                  fontWeight: 500,
                }}
              >
                📷 Real photo coming soon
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
