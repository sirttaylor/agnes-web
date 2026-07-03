import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IDD_KNOWLEDGE_BASE } from "@/lib/idd-knowledge-base";
import { theme, wrap, sectionPad, eyebrow } from "@/lib/theme";
import { AgnesOpenButton } from "@/components/agnes-open-button";

type Diagnoses = typeof IDD_KNOWLEDGE_BASE.diagnoses;
type DiagnosisKey = keyof Diagnoses;

const toSlug = (key: string) => key.replace(/_/g, "-");
const toKey = (slug: string) => slug.replace(/-/g, "_") as DiagnosisKey;

export function generateStaticParams() {
  return Object.keys(IDD_KNOWLEDGE_BASE.diagnoses).map((key) => ({
    slug: toSlug(key),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const d = IDD_KNOWLEDGE_BASE.diagnoses[toKey(slug)];
  if (!d) return {};
  return {
    title: `${d.name} and Adult Day Programs in Georgia | Dolly's`,
    description: `Learn how Georgia families support adults with ${d.name} through DBHDD services and day programs. Free guides from Dolly's Day Program.`,
  };
}

export default async function DiagnosisPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const d = IDD_KNOWLEDGE_BASE.diagnoses[toKey(slug)];
  if (!d) notFound();

  return (
    <main>
      {/* HERO */}
      <section style={{ background: theme.cream, ...sectionPad }}>
        <div style={{ ...wrap, maxWidth: 780 }}>
          <Link
            href="/diagnoses"
            style={{ fontSize: 14, fontWeight: 600, color: theme.green }}
          >
            ← All diagnoses
          </Link>
          <h1
            style={{
              fontSize: "clamp(2.2rem, 5vw, 3.4rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: theme.dark,
              margin: "18px 0 16px",
            }}
          >
            {d.name}
          </h1>
          <span
            style={{
              display: "inline-block",
              background: theme.green,
              color: "white",
              padding: "6px 16px",
              borderRadius: 999,
              fontSize: 14,
              fontWeight: 700,
              marginBottom: 24,
            }}
          >
            {d.common_name}
          </span>
          <p
            style={{
              fontSize: "clamp(1.1rem, 2.3vw, 1.35rem)",
              color: theme.muted,
              lineHeight: 1.65,
              margin: 0,
            }}
          >
            {d.description}
          </p>
        </div>
      </section>

      {/* SECTION 1 — Day program considerations */}
      <section style={{ background: theme.white, ...sectionPad }}>
        <div style={{ ...wrap, maxWidth: 900 }}>
          <div style={eyebrow}>What this means for day programs</div>
          <h2
            style={{
              fontSize: "clamp(1.7rem, 3.5vw, 2.4rem)",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              color: theme.dark,
              margin: "0 0 32px",
            }}
          >
            How we support this in our program
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 16,
            }}
          >
            {d.day_program_considerations.map((c) => (
              <div
                key={c}
                style={{
                  display: "flex",
                  gap: 14,
                  background: theme.softGreen,
                  border: `1px solid ${theme.border}`,
                  borderRadius: 14,
                  padding: "18px 20px",
                }}
              >
                <span
                  style={{
                    flexShrink: 0,
                    width: 26,
                    height: 26,
                    borderRadius: "50%",
                    background: theme.green,
                    color: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 15,
                    fontWeight: 700,
                  }}
                >
                  ✓
                </span>
                <span
                  style={{ fontSize: 16, color: theme.dark, lineHeight: 1.5 }}
                >
                  {c}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2 — Communication */}
      <section style={{ background: theme.cream, ...sectionPad }}>
        <div style={{ ...wrap, maxWidth: 780 }}>
          <div style={eyebrow}>Communication</div>
          <h2
            style={{
              fontSize: "clamp(1.7rem, 3.5vw, 2.4rem)",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              color: theme.dark,
              margin: "0 0 28px",
            }}
          >
            Connecting well matters most
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {d.communication_tips.map((t) => (
              <div
                key={t}
                style={{
                  display: "flex",
                  gap: 14,
                  alignItems: "flex-start",
                  padding: "14px 4px",
                  borderBottom: `1px solid ${theme.border}`,
                }}
              >
                <span
                  style={{
                    color: theme.green,
                    fontSize: 18,
                    fontWeight: 800,
                    lineHeight: 1.5,
                  }}
                >
                  →
                </span>
                <span
                  style={{ fontSize: 17, color: theme.dark, lineHeight: 1.5 }}
                >
                  {t}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 — For families */}
      <section style={{ background: theme.white, ...sectionPad }}>
        <div style={{ ...wrap, maxWidth: 780 }}>
          <div style={eyebrow}>For families</div>
          <h2
            style={{
              fontSize: "clamp(1.7rem, 3.5vw, 2.4rem)",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              color: theme.dark,
              margin: "0 0 28px",
            }}
          >
            What we want you to know
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {d.family_tips.map((t) => (
              <div
                key={t}
                style={{
                  background: theme.softGreen,
                  borderLeft: `4px solid ${theme.green}`,
                  borderRadius: "0 12px 12px 0",
                  padding: "18px 22px",
                  fontSize: 17,
                  color: theme.dark,
                  lineHeight: 1.6,
                }}
              >
                {t}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — Next steps CTA */}
      <section style={{ background: theme.white, padding: "0 clamp(20px, 6vw, 80px) clamp(64px, 9vw, 104px)" }}>
        <div
          style={{
            ...wrap,
            background: theme.darkGreen,
            borderRadius: 24,
            padding: "clamp(36px, 6vw, 64px)",
            textAlign: "center",
            color: "white",
          }}
        >
          <h2
            style={{
              fontSize: "clamp(1.6rem, 3.6vw, 2.4rem)",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              margin: "0 0 14px",
            }}
          >
            Ready to learn about day programs?
          </h2>
          <p
            style={{
              fontSize: 18,
              color: "#D6E3D9",
              lineHeight: 1.6,
              maxWidth: 560,
              margin: "0 auto 32px",
            }}
          >
            Dolly&apos;s Day Program supports adults with IDD in a warm community
            setting.
          </p>
          <div
            style={{
              display: "flex",
              gap: 14,
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Link
              href="/program#contact?interest=visit"
              style={{
                background: "white",
                color: theme.darkGreen,
                padding: "15px 30px",
                borderRadius: 14,
                fontSize: 16,
                fontWeight: 700,
              }}
            >
              Schedule a Visit
            </Link>
            <AgnesOpenButton
              style={{
                background: "transparent",
                color: "white",
                padding: "15px 30px",
                borderRadius: 14,
                fontSize: 16,
                fontWeight: 700,
                border: "1px solid rgba(255,255,255,0.4)",
              }}
            >
              Talk to Agnes
            </AgnesOpenButton>
          </div>
        </div>
      </section>
    </main>
  );
}
