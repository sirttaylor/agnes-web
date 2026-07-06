import type { Metadata } from "next";
import Link from "next/link";
import { IDD_KNOWLEDGE_BASE } from "@/lib/idd-knowledge-base";
import { theme, wrap, sectionPad, eyebrow } from "@/lib/theme";
import {
  InfinityMark,
  CommunityMark,
  ConnectionMark,
  BloomMark,
  HeartMark,
  SymbolRibbon,
} from "@/components/idd-art";

export const metadata: Metadata = {
  title: "IDD / DBHDD — Understanding IDD & Georgia Services | Dolly's",
  description:
    "The plain-language hub for intellectual and developmental disabilities and Georgia DBHDD services — a diagnosis guide bank plus IDD education for families.",
};

const toSlug = (key: string) => key.replace(/_/g, "-");

const valueCards = [
  { mark: <CommunityMark size={120} />, title: "You belong", body: "A community that welcomes exactly who you are.", bg: "#F0F5F1" },
  { mark: <ConnectionMark size={120} />, title: "Make friends", body: "Real friendships and people who are glad to see you.", bg: "#EDF2F6" },
  { mark: <BloomMark size={104} />, title: "Grow every day", body: "Learn new skills at your own pace, your own way.", bg: "#FBF1E8" },
  { mark: <HeartMark size={100} />, title: "You are valued", body: "Your gifts, your voice, and your choices matter here.", bg: "#F7EEEC" },
];

export default function IddDbhddHub() {
  const diagnoses = Object.entries(IDD_KNOWLEDGE_BASE.diagnoses);

  return (
    <main>
      {/* HERO */}
      <section style={{ background: theme.cream, ...sectionPad }}>
        <div style={{ ...wrap, textAlign: "center", maxWidth: 780 }}>
          <div style={eyebrow}>IDD / DBHDD</div>
          <h1
            style={{
              fontSize: "clamp(2.2rem, 5vw, 3.4rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: theme.dark,
              margin: "0 0 16px",
            }}
          >
            IDD &amp; DBHDD, in plain language
          </h1>
          <p
            style={{
              fontSize: "clamp(1.05rem, 2.3vw, 1.35rem)",
              color: theme.muted,
              lineHeight: 1.55,
              margin: 0,
            }}
          >
            Plain-language guides to intellectual and developmental disabilities,
            and how Georgia&apos;s DBHDD services work — built for families.
          </p>
        </div>
      </section>

      {/* CELEBRATION — relocated from the homepage */}
      <section style={{ background: theme.white, ...sectionPad }}>
        <div style={{ ...wrap, textAlign: "center" }}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
            <InfinityMark size={132} />
          </div>
          <div style={eyebrow}>The IDD community</div>
          <h2
            style={{
              fontSize: "clamp(1.7rem, 3.8vw, 2.6rem)",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              color: theme.dark,
              margin: "0 auto 18px",
              maxWidth: 720,
            }}
          >
            Disability is diversity.
          </h2>
          <p
            style={{
              fontSize: 18,
              color: theme.muted,
              lineHeight: 1.7,
              maxWidth: 640,
              margin: "0 auto 44px",
            }}
          >
            Intellectual and developmental disabilities are part of the full
            spectrum of human experience. However you think, move, or communicate
            — you belong here.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
              gap: 20,
            }}
          >
            {valueCards.map((c) => (
              <div
                key={c.title}
                className="lift-card"
                style={{
                  background: c.bg,
                  border: `1px solid ${theme.border}`,
                  borderRadius: 20,
                  padding: "28px 24px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    height: 130,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 8,
                  }}
                >
                  {c.mark}
                </div>
                <h3 style={{ fontSize: 20, fontWeight: 800, color: theme.dark, margin: "0 0 8px" }}>
                  {c.title}
                </h3>
                <p style={{ fontSize: 14, color: theme.muted, lineHeight: 1.6, margin: 0 }}>
                  {c.body}
                </p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 48 }}>
            <SymbolRibbon />
          </div>
        </div>
      </section>

      {/* DIAGNOSIS BANK */}
      <section style={{ background: theme.cream, ...sectionPad }}>
        <div style={wrap}>
          <div style={{ marginBottom: 40 }}>
            <div style={eyebrow}>Diagnosis guides</div>
            <h2
              style={{
                fontSize: "clamp(1.6rem, 3.6vw, 2.4rem)",
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: theme.dark,
                margin: 0,
              }}
            >
              Understanding IDD diagnoses
            </h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 24,
            }}
          >
            {diagnoses.map(([key, d]) => (
              <Link
                key={key}
                href={`/diagnoses/${toSlug(key)}`}
                className="lift-card"
                style={{
                  display: "block",
                  background: theme.white,
                  border: `1px solid ${theme.border}`,
                  borderRadius: 16,
                  padding: 24,
                }}
              >
                <h3
                  style={{
                    fontSize: 24,
                    fontWeight: 800,
                    letterSpacing: "-0.02em",
                    color: theme.dark,
                    margin: "0 0 4px",
                  }}
                >
                  {d.name}
                </h3>
                <div style={{ fontSize: 14, fontWeight: 600, color: theme.green, marginBottom: 14 }}>
                  {d.common_name}
                </div>
                <p style={{ fontSize: 15, color: theme.muted, lineHeight: 1.6, margin: "0 0 18px" }}>
                  {d.description}
                </p>
                <span style={{ fontSize: 15, fontWeight: 700, color: theme.green }}>
                  Read the guide →
                </span>
              </Link>
            ))}
          </div>

          {/* DBHDD guides — roadmap placeholder (compliance-safe, no promises) */}
          <div
            style={{
              marginTop: 40,
              background: theme.white,
              border: `1px dashed ${theme.border}`,
              borderRadius: 16,
              padding: "24px 28px",
              textAlign: "center",
              color: theme.muted,
              fontSize: 15,
              lineHeight: 1.6,
            }}
          >
            Plain-language guides to DBHDD eligibility, the planning list, and
            state-funded services are on the way. In the meantime, ask Agnes any
            question about Georgia IDD services.
          </div>
        </div>
      </section>
    </main>
  );
}
