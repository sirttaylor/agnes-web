import type { Metadata } from "next";
import { IDD_KNOWLEDGE_BASE } from "@/lib/idd-knowledge-base";
import { theme, wrap, sectionPad, eyebrow } from "@/lib/theme";
import { ChecklistDownload } from "@/components/checklist-download";

export const metadata: Metadata = {
  title: "The Transition Checklist | Dolly's Day Program",
  description:
    "A month-by-month checklist for Georgia families preparing for the transition from high school to adult IDD services. Free printable download.",
};

const { timeline } = IDD_KNOWLEDGE_BASE.transition;

export default function TransitionPage() {
  return (
    <main>
      {/* HERO */}
      <section style={{ background: theme.cream, ...sectionPad }}>
        <div style={{ ...wrap, maxWidth: 780 }}>
          <div style={eyebrow}>Transition planning</div>
          <h1
            style={{
              fontSize: "clamp(2.2rem, 5vw, 3.4rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: theme.dark,
              margin: "0 0 16px",
            }}
          >
            The Transition Checklist
          </h1>
          <p
            style={{
              fontSize: "clamp(1.1rem, 2.3vw, 1.4rem)",
              color: theme.muted,
              lineHeight: 1.55,
              margin: 0,
            }}
          >
            What to do 12 months, 6 months, and 3 months before graduation.
          </p>
        </div>
      </section>

      {/* TIMELINE */}
      <section style={{ background: theme.white, ...sectionPad }}>
        <div style={{ ...wrap, maxWidth: 820 }}>
          <div
            style={{
              position: "relative",
              borderLeft: `3px solid ${theme.green}`,
              marginLeft: 10,
              paddingLeft: "clamp(24px, 5vw, 44px)",
            }}
          >
            {timeline.map((t) => (
              <div
                key={t.timeframe}
                style={{ position: "relative", paddingBottom: 44 }}
              >
                {/* marker dot */}
                <span
                  style={{
                    position: "absolute",
                    left: "calc(-1 * clamp(24px, 5vw, 44px) - 11px)",
                    top: 2,
                    width: 20,
                    height: 20,
                    borderRadius: "50%",
                    background: theme.green,
                    border: `4px solid ${theme.white}`,
                    boxShadow: `0 0 0 2px ${theme.green}`,
                  }}
                />
                <h2
                  style={{
                    fontSize: "clamp(1.3rem, 3vw, 1.7rem)",
                    fontWeight: 800,
                    letterSpacing: "-0.02em",
                    color: theme.dark,
                    margin: "0 0 16px",
                  }}
                >
                  {t.timeframe}
                </h2>
                <ul
                  style={{
                    listStyle: "none",
                    margin: 0,
                    padding: 0,
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                  }}
                >
                  {t.actions.map((a) => (
                    <li
                      key={a}
                      style={{
                        display: "flex",
                        gap: 12,
                        alignItems: "flex-start",
                        background: theme.softGreen,
                        border: `1px solid ${theme.border}`,
                        borderRadius: 12,
                        padding: "12px 16px",
                      }}
                    >
                      <span
                        style={{
                          flexShrink: 0,
                          width: 20,
                          height: 20,
                          borderRadius: 5,
                          border: `2px solid ${theme.green}`,
                          background: theme.white,
                          marginTop: 1,
                        }}
                      />
                      <span
                        style={{
                          fontSize: 16,
                          color: theme.dark,
                          lineHeight: 1.45,
                        }}
                      >
                        {a}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DOWNLOAD */}
      <section style={{ background: theme.cream, ...sectionPad }}>
        <div
          style={{
            ...wrap,
            maxWidth: 720,
            background: theme.white,
            border: `1px solid ${theme.border}`,
            borderRadius: 24,
            padding: "clamp(32px, 6vw, 56px)",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 44, marginBottom: 16 }}>📄</div>
          <h2
            style={{
              fontSize: "clamp(1.6rem, 3.6vw, 2.2rem)",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              color: theme.dark,
              margin: "0 0 14px",
            }}
          >
            Get the printable checklist
          </h2>
          <p
            style={{
              fontSize: 17,
              color: theme.muted,
              lineHeight: 1.6,
              maxWidth: 520,
              margin: "0 auto 28px",
            }}
          >
            Download our free PDF transition checklist to share with your
            family, support coordinator, and school team.
          </p>
          <ChecklistDownload />
        </div>
      </section>
    </main>
  );
}
