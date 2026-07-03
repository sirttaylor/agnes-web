import type { Metadata } from "next";
import Link from "next/link";
import { IDD_KNOWLEDGE_BASE } from "@/lib/idd-knowledge-base";
import { theme, wrap, sectionPad, eyebrow } from "@/lib/theme";
import { FaqAccordion } from "@/components/faq-accordion";

export const metadata: Metadata = {
  title: "Georgia DBHDD Waivers Explained (NOW & COMP) | Dolly's Day Program",
  description:
    "A plain-language guide to the Georgia NOW and COMP Medicaid waivers — who qualifies, what they cover, how to apply, and what to do while you wait.",
};

const { NOW, COMP } = IDD_KNOWLEDGE_BASE.waivers;

const steps = [
  {
    title: "Contact DBHDD",
    body: "Reach out to your regional DBHDD field office to begin the intake process and confirm your loved one's eligibility.",
  },
  {
    title: "Get a support coordinator",
    body: "Choose a DBHDD-approved support coordination agency. They guide you through the whole system and are funded by Medicaid.",
  },
  {
    title: "Complete the assessment",
    body: "Your loved one is assessed to document their needs and the level of services required. This determines which waiver fits.",
  },
  {
    title: "Get on the waitlist",
    body: "Your application is placed on the planning list. Apply as early as possible — the wait can be months to years.",
  },
  {
    title: "Stay in contact",
    body: "Keep your information current and respond promptly. Report any changes in your situation to your support coordinator.",
  },
  {
    title: "Accept your slot",
    body: "When a waiver slot is offered, your support coordinator helps you build a plan and choose your services and providers.",
  },
];

const whileWaiting = [
  {
    icon: "📋",
    title: "Keep documents ready",
    body: "Gather diagnosis records, IEPs, and medical history so you can move quickly when a slot opens.",
  },
  {
    icon: "🏫",
    title: "Visit day programs",
    body: "Tour programs now so you know your preferences before funding arrives.",
  },
  {
    icon: "💵",
    title: "Ask about private pay",
    body: "Some programs accept private pay while you wait for waiver funding.",
  },
  {
    icon: "📞",
    title: "Stay in touch",
    body: "Check in with your support coordinator regularly and update any changes.",
  },
  {
    icon: "🤝",
    title: "Build your network",
    body: "Connect with The Arc Georgia and local family groups for support and advice.",
  },
  {
    icon: "🎯",
    title: "Plan the goals",
    body: "Think about what a meaningful day looks like so your plan reflects your family's priorities.",
  },
];

export default function WaiversPage() {
  return (
    <main>
      {/* HERO */}
      <section style={{ background: theme.cream, ...sectionPad }}>
        <div style={{ ...wrap, maxWidth: 780 }}>
          <div style={eyebrow}>Waiver guide</div>
          <h1
            style={{
              fontSize: "clamp(2.2rem, 5vw, 3.4rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: theme.dark,
              margin: "0 0 16px",
            }}
          >
            Georgia DBHDD Waivers Explained
          </h1>
          <p
            style={{
              fontSize: "clamp(1.1rem, 2.3vw, 1.4rem)",
              color: theme.muted,
              lineHeight: 1.55,
              margin: 0,
            }}
          >
            Everything families need to know about NOW and COMP waiver services
            in plain language.
          </p>
        </div>
      </section>

      {/* SECTION 1 — What is a waiver */}
      <section style={{ background: theme.white, ...sectionPad }}>
        <div style={{ ...wrap, maxWidth: 780 }}>
          <div style={eyebrow}>The basics</div>
          <h2 style={h2Style}>What is a waiver?</h2>
          <p style={pStyle}>
            A Medicaid waiver is a program that pays for services to help people
            with disabilities live in their community instead of an institution.
          </p>
          <p style={pStyle}>
            Georgia has two main waivers for people with intellectual and
            developmental disabilities: the NOW waiver and the COMP waiver.
          </p>
        </div>
      </section>

      {/* SECTION 2 — NOW vs COMP */}
      <section style={{ background: theme.cream, ...sectionPad }}>
        <div style={wrap}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div style={eyebrow}>Compare</div>
            <h2 style={{ ...h2Style, marginBottom: 0 }}>NOW vs COMP</h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 24,
            }}
          >
            <WaiverCard
              title={NOW.name}
              whoFor="Individuals who need fewer services and live at home or in the community."
              services={NOW.services_covered}
              waitNote={NOW.waitlist_note}
            />
            <WaiverCard
              title={COMP.name}
              whoFor="Individuals who need more intensive services, including residential support options."
              services={COMP.services_covered}
              waitNote="Wait times vary by county and level of need. Applying early is essential."
            />
          </div>
        </div>
      </section>

      {/* SECTION 3 — How to apply */}
      <section style={{ background: theme.white, ...sectionPad }}>
        <div style={wrap}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div style={eyebrow}>Step by step</div>
            <h2 style={{ ...h2Style, marginBottom: 0 }}>How to apply</h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 20,
            }}
          >
            {steps.map((s, i) => (
              <div
                key={s.title}
                style={{
                  background: theme.white,
                  border: `1px solid ${theme.border}`,
                  borderRadius: 18,
                  padding: 28,
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    background: theme.softGreen,
                    color: theme.green,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 20,
                    fontWeight: 800,
                    marginBottom: 16,
                  }}
                >
                  {i + 1}
                </div>
                <h3
                  style={{
                    fontSize: 19,
                    fontWeight: 700,
                    color: theme.dark,
                    margin: "0 0 10px",
                  }}
                >
                  {s.title}
                </h3>
                <p
                  style={{
                    fontSize: 15,
                    color: theme.muted,
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  {s.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — While you wait */}
      <section style={{ background: theme.softGreen, ...sectionPad }}>
        <div style={wrap}>
          <div style={{ textAlign: "center", marginBottom: 48, maxWidth: 640, marginInline: "auto" }}>
            <div style={eyebrow}>While you wait</div>
            <h2 style={{ ...h2Style, marginBottom: 12 }}>
              The waitlist can feel overwhelming
            </h2>
            <p style={{ ...pStyle, margin: 0 }}>
              Here is what to do while you wait.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 20,
            }}
          >
            {whileWaiting.map((t) => (
              <div
                key={t.title}
                style={{
                  background: theme.white,
                  border: `1px solid ${theme.border}`,
                  borderRadius: 16,
                  padding: 24,
                }}
              >
                <div style={{ fontSize: 30, marginBottom: 12 }}>{t.icon}</div>
                <h3
                  style={{
                    fontSize: 18,
                    fontWeight: 700,
                    color: theme.dark,
                    margin: "0 0 8px",
                  }}
                >
                  {t.title}
                </h3>
                <p
                  style={{
                    fontSize: 14,
                    color: theme.muted,
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  {t.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 — Find a support coordinator */}
      <section style={{ background: theme.white, ...sectionPad }}>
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
          <div style={{ ...eyebrow, color: "#A9C7B2" }}>Support coordination</div>
          <h2
            style={{
              fontSize: "clamp(1.6rem, 3.6vw, 2.4rem)",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              margin: "0 0 16px",
            }}
          >
            Find a support coordinator
          </h2>
          <p
            style={{
              fontSize: 18,
              color: "#D6E3D9",
              lineHeight: 1.6,
              maxWidth: 620,
              margin: "0 auto 32px",
            }}
          >
            A support coordinator is your guide through the DBHDD system. They
            are funded by Medicaid and essential for waiver services.
          </p>
          <Link
            href="/#contact"
            style={{
              display: "inline-block",
              background: "white",
              color: theme.darkGreen,
              padding: "15px 30px",
              borderRadius: 14,
              fontSize: 16,
              fontWeight: 700,
            }}
          >
            Get help finding one
          </Link>
        </div>
      </section>

      {/* SECTION 6 — FAQ */}
      <section style={{ background: theme.cream, ...sectionPad }}>
        <div style={{ ...wrap, maxWidth: 820 }}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <div style={eyebrow}>Questions</div>
            <h2 style={{ ...h2Style, marginBottom: 0 }}>
              Frequently asked questions
            </h2>
          </div>
          <FaqAccordion items={IDD_KNOWLEDGE_BASE.transition.common_questions} />
        </div>
      </section>
    </main>
  );
}

function WaiverCard({
  title,
  whoFor,
  services,
  waitNote,
}: {
  title: string;
  whoFor: string;
  services: string[];
  waitNote: string;
}) {
  return (
    <div
      style={{
        background: theme.white,
        border: `1px solid ${theme.border}`,
        borderTop: `5px solid ${theme.green}`,
        borderRadius: 18,
        padding: 32,
      }}
    >
      <h3
        style={{
          fontSize: 24,
          fontWeight: 800,
          letterSpacing: "-0.02em",
          color: theme.dark,
          margin: "0 0 16px",
        }}
      >
        {title}
      </h3>
      <div style={subLabel}>Who it&apos;s for</div>
      <p style={{ fontSize: 15, color: theme.muted, lineHeight: 1.6, margin: "0 0 20px" }}>
        {whoFor}
      </p>
      <div style={subLabel}>Services covered</div>
      <ul style={{ margin: "0 0 20px", padding: 0, listStyle: "none" }}>
        {services.map((s) => (
          <li
            key={s}
            style={{
              display: "flex",
              gap: 10,
              fontSize: 15,
              color: theme.dark,
              padding: "6px 0",
            }}
          >
            <span style={{ color: theme.green, fontWeight: 800 }}>✓</span>
            {s}
          </li>
        ))}
      </ul>
      <div style={subLabel}>Wait time</div>
      <p style={{ fontSize: 14, color: theme.muted, lineHeight: 1.6, margin: 0 }}>
        {waitNote}
      </p>
    </div>
  );
}

const h2Style: React.CSSProperties = {
  fontSize: "clamp(1.7rem, 3.5vw, 2.4rem)",
  fontWeight: 800,
  letterSpacing: "-0.02em",
  color: theme.dark,
  margin: "0 0 20px",
};

const pStyle: React.CSSProperties = {
  fontSize: 17,
  color: theme.muted,
  lineHeight: 1.7,
  margin: "0 0 16px",
};

const subLabel: React.CSSProperties = {
  fontSize: 12,
  fontWeight: 700,
  textTransform: "uppercase",
  letterSpacing: "0.08em",
  color: theme.green,
  marginBottom: 8,
};
