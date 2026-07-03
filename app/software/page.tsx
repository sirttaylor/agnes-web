import type { Metadata } from "next";
import { theme, wrap, sectionPad, eyebrow } from "@/lib/theme";
import { DemoForm } from "@/components/demo-form";

export const metadata: Metadata = {
  title: "SIS+ Agnes — AI Documentation for IDD Providers | Dolly's",
  description:
    "SIS+ Agnes is the AI-powered documentation platform built by caregivers for caregivers, designed for Georgia DBHDD Day Support Services providers.",
};

const problems = [
  { before: "Type notes manually", after: "Speak and Agnes logs it" },
  { before: "Generic templates", after: "AI that knows each individual" },
  { before: "Hope you remembered", after: "Real-time prompts and alerts" },
];

const compareRows: { feature: string; therap: boolean }[] = [
  { feature: "Voice documentation", therap: false },
  { feature: "AI behavioral prediction", therap: false },
  { feature: "Individual intelligence engine", therap: false },
  { feature: "Family portal", therap: true },
  { feature: "Predictive health alerts", therap: false },
  { feature: "Morning briefing", therap: false },
  { feature: "Evidence-backed DDP notes", therap: true },
  { feature: "Independence trajectory modeling", therap: false },
  { feature: "Real-time intervention surfacing", therap: false },
  { feature: "Clinical handoff generation", therap: false },
  { feature: "DBHDD compliance enforcement", therap: true },
];

const features = [
  {
    icon: "🎙️",
    name: "Voice Documentation",
    body: "Staff speak what they observe. Agnes logs it instantly.",
  },
  {
    icon: "🧠",
    name: "Behavioral Intelligence",
    body: "Agnes learns each individual's patterns and predicts difficult days before they happen.",
  },
  {
    icon: "📋",
    name: "DBHDD Compliance",
    body: "Every required field enforced. Every deadline tracked. Audit-ready always.",
  },
  {
    icon: "🎯",
    name: "ISP Goal Tracking",
    body: "Goals connected to daily documentation. Evidence-backed quarterly notes.",
  },
  {
    icon: "👨‍👩‍👧",
    name: "Agnes Connect",
    body: "Families see their loved one's day in real time. Home observations feed the morning briefing.",
  },
  {
    icon: "⚡",
    name: "Morning Briefing",
    body: "Every shift starts with Agnes telling staff exactly what to prepare for.",
  },
];

export default function SoftwarePage() {
  return (
    <main style={{ background: theme.white }}>
      {/* HERO */}
      <section
        style={{
          background: theme.cagBlack,
          color: "white",
          ...sectionPad,
        }}
      >
        <div style={{ ...wrap, maxWidth: 820 }}>
          <div
            style={{
              fontSize: "clamp(2.6rem, 7vw, 4.6rem)",
              fontStyle: "italic",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: theme.cagBeige,
              margin: "0 0 20px",
              lineHeight: 1.02,
            }}
          >
            SIS+ Agnes
          </div>
          <p
            style={{
              fontSize: "clamp(1.3rem, 3vw, 2rem)",
              fontWeight: 600,
              color: "white",
              lineHeight: 1.35,
              margin: "0 0 12px",
              maxWidth: 720,
            }}
          >
            The AI-powered documentation platform built by caregivers for
            caregivers.
          </p>
          <p
            style={{
              fontSize: 17,
              color: "rgba(255,255,255,0.7)",
              margin: "0 0 36px",
            }}
          >
            Built for Georgia DBHDD Day Support Services providers.
          </p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <a
              href="#demo"
              style={{
                background: theme.cagBeige,
                color: theme.cagBlack,
                padding: "15px 30px",
                borderRadius: 14,
                fontSize: 16,
                fontWeight: 700,
              }}
            >
              Request a Demo
            </a>
            <a
              href="#pricing"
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
              View Pricing
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 1 — The problem */}
      <section style={{ background: theme.white, ...sectionPad }}>
        <div style={wrap}>
          <div style={{ textAlign: "center", maxWidth: 680, margin: "0 auto 48px" }}>
            <div style={eyebrow}>The problem</div>
            <h2 style={h2Style}>
              Documentation takes caregivers away from care.
            </h2>
            <p style={{ fontSize: 18, color: theme.muted, lineHeight: 1.6, margin: 0 }}>
              The average DSP spends 2 hours per shift on documentation. Agnes
              changes that.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 20,
            }}
          >
            {problems.map((p) => (
              <div
                key={p.before}
                style={{
                  border: `1px solid ${theme.border}`,
                  borderRadius: 18,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    padding: "20px 24px",
                    background: "#FBEDEA",
                    color: "#8a3b2a",
                    fontSize: 16,
                    fontWeight: 600,
                  }}
                >
                  <span style={{ opacity: 0.7, fontWeight: 700, fontSize: 12, textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: 6 }}>
                    Before
                  </span>
                  {p.before}
                </div>
                <div
                  style={{
                    padding: "20px 24px",
                    background: theme.softGreen,
                    color: theme.darkGreen,
                    fontSize: 16,
                    fontWeight: 700,
                  }}
                >
                  <span style={{ opacity: 0.7, fontWeight: 700, fontSize: 12, textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: 6 }}>
                    After
                  </span>
                  {p.after}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2 — Agnes vs Therap */}
      <section style={{ background: theme.cream, ...sectionPad }}>
        <div style={{ ...wrap, maxWidth: 820 }}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <div style={eyebrow}>Comparison</div>
            <h2 style={{ ...h2Style, marginBottom: 0 }}>Agnes vs Therap</h2>
          </div>
          <div
            style={{
              background: theme.white,
              border: `1px solid ${theme.border}`,
              borderRadius: 18,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 90px 90px",
                padding: "16px 20px",
                background: theme.cagBlack,
                color: "white",
                fontWeight: 700,
                fontSize: 14,
              }}
            >
              <span>Feature</span>
              <span style={{ textAlign: "center", color: theme.cagBeige }}>Agnes</span>
              <span style={{ textAlign: "center" }}>Therap</span>
            </div>
            {compareRows.map((r, i) => (
              <div
                key={r.feature}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 90px 90px",
                  padding: "14px 20px",
                  alignItems: "center",
                  background: i % 2 ? theme.cream : theme.white,
                  fontSize: 15,
                  color: theme.dark,
                }}
              >
                <span>{r.feature}</span>
                <span style={{ textAlign: "center", color: theme.green, fontWeight: 800, fontSize: 18 }}>
                  ✓
                </span>
                <span
                  style={{
                    textAlign: "center",
                    color: r.therap ? theme.green : "#c0392b",
                    fontWeight: 800,
                    fontSize: 18,
                  }}
                >
                  {r.therap ? "✓" : "✕"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 — Key features */}
      <section style={{ background: theme.white, ...sectionPad }}>
        <div style={wrap}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div style={eyebrow}>Key features</div>
            <h2 style={{ ...h2Style, marginBottom: 0 }}>
              Built for how caregivers actually work
            </h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 20,
            }}
          >
            {features.map((f) => (
              <div
                key={f.name}
                style={{
                  background: theme.white,
                  border: `1px solid ${theme.border}`,
                  borderRadius: 18,
                  padding: 28,
                }}
              >
                <div style={{ fontSize: 34, marginBottom: 16 }}>{f.icon}</div>
                <h3 style={{ fontSize: 20, fontWeight: 700, color: theme.dark, margin: "0 0 10px" }}>
                  {f.name}
                </h3>
                <p style={{ fontSize: 15, color: theme.muted, lineHeight: 1.6, margin: 0 }}>
                  {f.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — Demo request */}
      <section id="demo" style={{ background: theme.cagBlack, color: "white", ...sectionPad }}>
        <div style={wrap}>
          <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 40px" }}>
            <div style={{ ...eyebrow, color: theme.cagBeige }}>Get a demo</div>
            <h2
              style={{
                fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: "white",
                margin: "0 0 14px",
              }}
            >
              See Agnes in Action
            </h2>
            <p style={{ fontSize: 17, color: "rgba(255,255,255,0.7)", margin: 0 }}>
              We&apos;ll show you a live demo tailored to your program.
            </p>
          </div>
          <DemoForm />
        </div>
      </section>

      {/* SECTION 5 — Pricing */}
      <section id="pricing" style={{ background: theme.cream, ...sectionPad }}>
        <div style={{ ...wrap, maxWidth: 640, textAlign: "center" }}>
          <div style={eyebrow}>Pricing</div>
          <h2 style={{ ...h2Style, marginBottom: 14 }}>
            Simple, transparent pricing.
          </h2>
          <p style={{ fontSize: 18, color: theme.muted, lineHeight: 1.6, margin: "0 0 12px" }}>
            Pricing based on program size. No per-individual fees. No hidden
            costs.
          </p>
          <p style={{ fontSize: 18, color: theme.muted, lineHeight: 1.6, margin: "0 0 28px" }}>
            Contact us for a quote tailored to your program.
          </p>
          <a
            href="#demo"
            style={{
              display: "inline-block",
              background: theme.green,
              color: "white",
              padding: "15px 30px",
              borderRadius: 14,
              fontSize: 16,
              fontWeight: 700,
            }}
          >
            Request a Quote
          </a>
        </div>
      </section>
    </main>
  );
}

const h2Style: React.CSSProperties = {
  fontSize: "clamp(1.7rem, 3.6vw, 2.5rem)",
  fontWeight: 800,
  letterSpacing: "-0.02em",
  color: theme.dark,
  margin: "0 0 18px",
};
