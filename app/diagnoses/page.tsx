import type { Metadata } from "next";
import Link from "next/link";
import { IDD_KNOWLEDGE_BASE } from "@/lib/idd-knowledge-base";
import { theme, wrap, sectionPad, eyebrow } from "@/lib/theme";

export const metadata: Metadata = {
  title: "Understanding IDD Diagnoses | Dolly's Day Program",
  description:
    "Plain-language guides to autism, Down syndrome, intellectual disability, cerebral palsy, Prader-Willi, and Angelman syndrome for Georgia families.",
};

const toSlug = (key: string) => key.replace(/_/g, "-");

export default function DiagnosesIndex() {
  const diagnoses = Object.entries(IDD_KNOWLEDGE_BASE.diagnoses);

  return (
    <main>
      <section style={{ background: theme.cream, ...sectionPad }}>
        <div style={{ ...wrap, textAlign: "center", maxWidth: 760 }}>
          <div style={eyebrow}>Knowledge base</div>
          <h1
            style={{
              fontSize: "clamp(2.2rem, 5vw, 3.4rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: theme.dark,
              margin: "0 0 16px",
            }}
          >
            Understanding IDD Diagnoses
          </h1>
          <p
            style={{
              fontSize: "clamp(1.05rem, 2.3vw, 1.35rem)",
              color: theme.muted,
              lineHeight: 1.5,
              margin: 0,
            }}
          >
            Plain-language guides for Georgia families
          </p>
        </div>
      </section>

      <section style={{ background: theme.white, ...sectionPad }}>
        <div
          style={{
            ...wrap,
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
              <h2
                style={{
                  fontSize: 24,
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                  color: theme.dark,
                  margin: "0 0 4px",
                }}
              >
                {d.name}
              </h2>
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: theme.green,
                  marginBottom: 14,
                }}
              >
                {d.common_name}
              </div>
              <p
                style={{
                  fontSize: 15,
                  color: theme.muted,
                  lineHeight: 1.6,
                  margin: "0 0 18px",
                }}
              >
                {d.description}
              </p>
              <span
                style={{
                  fontSize: 15,
                  fontWeight: 700,
                  color: theme.green,
                }}
              >
                Read the guide →
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
