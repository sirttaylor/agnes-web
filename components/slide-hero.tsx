"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import Fade from "embla-carousel-fade";

const slideBase: React.CSSProperties = {
  position: "relative",
  flex: "0 0 100%",
  minWidth: 0,
  height: "100vh",
  minHeight: 600,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "80px clamp(24px, 6vw, 80px)",
  overflow: "hidden",
};

const primaryBtn = (bg: string, color: string): React.CSSProperties => ({
  background: bg,
  color,
  padding: "15px 30px",
  borderRadius: 9999,
  fontSize: 15,
  fontWeight: 700,
  display: "inline-block",
});

const outlineBtn: React.CSSProperties = {
  background: "transparent",
  color: "white",
  padding: "15px 30px",
  borderRadius: 9999,
  fontSize: 15,
  fontWeight: 700,
  border: "1px solid rgba(255,255,255,0.6)",
  display: "inline-block",
};

export function SlideHero() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 5000, stopOnInteraction: false }),
    Fade(),
  ]);
  const [selected, setSelected] = useState(0);
  const [count, setCount] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelected(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    setCount(emblaApi.scrollSnapList().length);
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  const scrollTo = (i: number) => emblaApi && emblaApi.scrollTo(i);
  const prev = () => emblaApi && emblaApi.scrollPrev();
  const next = () => emblaApi && emblaApi.scrollNext();

  return (
    <section style={{ position: "relative" }}>
      <div style={{ overflow: "hidden" }} ref={emblaRef}>
        <div style={{ display: "flex" }}>
          {/* SLIDE 1 — Welcome */}
          <div style={{ ...slideBase, background: "#2D5A3E" }}>
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "rgba(0,0,0,0.3)",
              }}
            />
            <div
              style={{
                position: "relative",
                textAlign: "center",
                maxWidth: 720,
              }}
            >
              <div
                style={{
                  fontSize: 12,
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  color: "#C4B99A",
                  fontWeight: 700,
                  marginBottom: 20,
                }}
              >
                Winder, Georgia · DBHDD Region 2
              </div>
              <h1
                style={{
                  fontSize: "clamp(36px, 6vw, 68px)",
                  fontWeight: 800,
                  color: "white",
                  letterSpacing: "-2px",
                  lineHeight: 1.05,
                  margin: "0 0 20px",
                }}
              >
                Welcome to Dolly&apos;s Day Program
              </h1>
              <p
                style={{
                  fontSize: 18,
                  color: "rgba(255,255,255,0.85)",
                  maxWidth: 560,
                  margin: "0 auto 32px",
                  lineHeight: 1.6,
                }}
              >
                A warm community for adults with intellectual and developmental
                disabilities.
              </p>
              <div
                style={{
                  display: "flex",
                  gap: 14,
                  justifyContent: "center",
                  flexWrap: "wrap",
                }}
              >
                <Link href="/program" style={primaryBtn("white", "#2D5A3E")}>
                  Learn About Our Program
                </Link>
                <Link href="/#contact" style={outlineBtn}>
                  Schedule a Visit
                </Link>
              </div>
            </div>
          </div>

          {/* SLIDE 2 — Community */}
          <div
            style={{
              ...slideBase,
              background: "linear-gradient(135deg, #D4844A 0%, #C4733A 100%)",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                transform: "translate(-50%, -50%)",
                fontSize: "clamp(90px, 20vw, 180px)",
                fontWeight: 800,
                color: "white",
                opacity: 0.08,
                whiteSpace: "nowrap",
                pointerEvents: "none",
                letterSpacing: "-4px",
              }}
            >
              Community
            </div>
            <div
              style={{ position: "relative", textAlign: "center", maxWidth: 720 }}
            >
              <h2
                style={{
                  fontSize: "clamp(32px, 5vw, 56px)",
                  fontWeight: 800,
                  color: "white",
                  letterSpacing: "-1px",
                  lineHeight: 1.1,
                  margin: "0 0 20px",
                }}
              >
                A place where everyone belongs.
              </h2>
              <p
                style={{
                  fontSize: 16,
                  color: "rgba(255,255,255,0.9)",
                  maxWidth: 560,
                  margin: "0 auto",
                  lineHeight: 1.7,
                }}
              >
                Our program supports adults with IDD to live full, connected
                lives through meaningful daily activities, community access, and
                genuine care.
              </p>
            </div>
          </div>

          {/* SLIDE 3 — For individuals */}
          <div
            style={{
              ...slideBase,
              background: "linear-gradient(135deg, #4A7A9B 0%, #3A6A8B 100%)",
            }}
          >
            <div
              style={{ position: "relative", textAlign: "center", maxWidth: 720 }}
            >
              <h2
                style={{
                  fontSize: "clamp(36px, 5vw, 60px)",
                  fontWeight: 800,
                  color: "white",
                  letterSpacing: "-1.5px",
                  lineHeight: 1.05,
                  margin: "0 0 20px",
                }}
              >
                This place is for you.
              </h2>
              <p
                style={{
                  fontSize: 18,
                  color: "rgba(255,255,255,0.9)",
                  maxWidth: 560,
                  margin: "0 auto 32px",
                  lineHeight: 1.7,
                }}
              >
                At Dolly&apos;s Day Program you can make friends, learn new
                skills, go on trips in the community, and have fun every day.
              </p>
              <Link href="/program" style={primaryBtn("white", "#3A6A8B")}>
                Come see us.
              </Link>
            </div>
          </div>

          {/* SLIDE 4 — Families */}
          <div style={{ ...slideBase, background: "#F5F0E8" }}>
            <div
              style={{ position: "relative", textAlign: "center", maxWidth: 720 }}
            >
              <h2
                style={{
                  fontSize: "clamp(32px, 5vw, 56px)",
                  fontWeight: 800,
                  color: "#1A1A1A",
                  letterSpacing: "-1px",
                  lineHeight: 1.1,
                  margin: "0 0 20px",
                }}
              >
                Georgia families, you are not alone.
              </h2>
              <p
                style={{
                  fontSize: 16,
                  color: "#5A5A5A",
                  maxWidth: 560,
                  margin: "0 auto 32px",
                  lineHeight: 1.7,
                }}
              >
                We understand the transition from school to adult services. We
                have walked this path with hundreds of families and we are here
                to help you navigate it.
              </p>
              <Link href="/#families" style={primaryBtn("#4A7C59", "white")}>
                Free Resources for Families →
              </Link>
            </div>
          </div>

          {/* SLIDE 5 — SIS+ Agnes */}
          <div style={{ ...slideBase, background: "#0C0B09" }}>
            <div
              style={{ position: "relative", textAlign: "center", maxWidth: 720 }}
            >
              <h2
                style={{
                  fontSize: "clamp(32px, 5vw, 56px)",
                  fontWeight: 800,
                  color: "#C4B99A",
                  letterSpacing: "-1px",
                  lineHeight: 1.1,
                  margin: "0 0 20px",
                }}
              >
                Built by caregivers. Powered by AI.
              </h2>
              <p
                style={{
                  fontSize: 16,
                  color: "rgba(255,255,255,0.7)",
                  maxWidth: 560,
                  margin: "0 auto 32px",
                  lineHeight: 1.7,
                }}
              >
                SIS+ Agnes is the documentation platform we built for our own
                program. Now available for DBHDD providers across Georgia.
              </p>
              <Link href="/software" style={primaryBtn("#C4B99A", "#0C0B09")}>
                Learn About SIS+ Agnes →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Arrows */}
      <button
        aria-label="Previous slide"
        onClick={prev}
        style={arrowStyle("left")}
      >
        ‹
      </button>
      <button
        aria-label="Next slide"
        onClick={next}
        style={arrowStyle("right")}
      >
        ›
      </button>

      {/* Dots */}
      <div
        style={{
          position: "absolute",
          bottom: 28,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 12,
          zIndex: 3,
        }}
      >
        {Array.from({ length: count }).map((_, i) => (
          <button
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => scrollTo(i)}
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              cursor: "pointer",
              padding: 0,
              background: i === selected ? "white" : "transparent",
              border: "1.5px solid white",
              transition: "background 0.2s",
            }}
          />
        ))}
      </div>
    </section>
  );
}

function arrowStyle(side: "left" | "right"): React.CSSProperties {
  return {
    position: "absolute",
    top: "50%",
    [side]: "clamp(8px, 3vw, 28px)",
    transform: "translateY(-50%)",
    width: 48,
    height: 48,
    borderRadius: "50%",
    background: "rgba(0,0,0,0.25)",
    color: "white",
    border: "1px solid rgba(255,255,255,0.4)",
    fontSize: 26,
    lineHeight: 1,
    cursor: "pointer",
    zIndex: 3,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };
}
