import { InquiryForm } from "@/components/inquiry-form";

const GREEN = "#4A7C59";
const CREAM = "#F7F5F0";
const DARK = "#1A1A1A";
const MUTED = "#5A5A5A";
const BORDER = "#E8E4DC";
const DARK_GREEN = "#2F4A38";

function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        fontWeight: 800,
        fontSize: 22,
        letterSpacing: "-0.02em",
        color: light ? "#FFFFFF" : GREEN,
      }}
    >
      <span style={{ fontSize: 24 }}>🌿</span>
      Agnes
    </div>
  );
}

const sectionPad: React.CSSProperties = {
  padding: "clamp(64px, 9vw, 112px) clamp(20px, 6vw, 80px)",
};

const maxWrap: React.CSSProperties = {
  maxWidth: 1120,
  margin: "0 auto",
  width: "100%",
};

const eyebrow: React.CSSProperties = {
  textTransform: "uppercase",
  letterSpacing: "0.12em",
  fontSize: 13,
  fontWeight: 700,
  color: GREEN,
  marginBottom: 16,
};

export default function Home() {
  return (
    <main style={{ background: "#FFFFFF" }}>
      {/* OPENING SECTION — Our Program (Dolly's Day Program) */}
      <section id="program" style={{ background: "#FFFFFF" }}>
        <div className="program-grid">
          {/* LEFT — photo placeholder */}
          <div
            className="program-photo"
            style={{
              background: "linear-gradient(135deg, #4A7C59 0%, #3a6347 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 24,
            }}
          >
            <span
              style={{
                fontSize: 14,
                color: "white",
                opacity: 0.8,
                textAlign: "center",
              }}
            >
              📸 Photo of Dolly&apos;s Day Program
            </span>
          </div>

          {/* RIGHT — story */}
          <div
            className="program-right"
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <div style={{ marginBottom: 32 }}>
              <span
                style={{
                  fontStyle: "italic",
                  fontWeight: 700,
                  fontSize: 18,
                  color: GREEN,
                }}
              >
                Agnes
              </span>
              <div style={{ fontSize: 11, color: "#8A8A8A" }}>
                by Dolly&apos;s Day Program
              </div>
            </div>

            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "1px",
                color: GREEN,
                marginBottom: 12,
              }}
            >
              Welcome to Dolly&apos;s Day Program
            </div>

            <h2
              style={{
                fontSize: 32,
                fontWeight: 800,
                letterSpacing: "-1px",
                color: DARK,
                lineHeight: 1.2,
                margin: "0 0 16px",
              }}
            >
              A warm community for adults with IDD in Georgia.
            </h2>

            <p
              style={{
                fontSize: 15,
                color: MUTED,
                lineHeight: 1.8,
                margin: "0 0 32px",
              }}
            >
              Dolly&apos;s Day Program has supported adults with intellectual and
              developmental disabilities in Georgia since we opened our doors. We
              built Agnes, our AI-powered documentation platform, because we
              believed caregivers deserved better tools and families deserved
              better information. Everything on this site comes from what we have
              learned walking alongside the individuals and families we serve.
            </p>

            <div style={{ display: "flex", gap: 40, marginBottom: 32 }}>
              <div>
                <div style={{ fontSize: 28, fontWeight: 800, color: GREEN }}>
                  14+
                </div>
                <div style={{ fontSize: 11, color: "#8A8A8A" }}>
                  individuals supported daily
                </div>
              </div>
              <div>
                <div style={{ fontSize: 28, fontWeight: 800, color: GREEN }}>
                  DBHDD
                </div>
                <div style={{ fontSize: 11, color: "#8A8A8A" }}>
                  certified program
                </div>
              </div>
            </div>

            <div className="program-actions">
              <a
                href="#contact"
                className="program-btn"
                style={{
                  height: 48,
                  padding: "0 24px",
                  background: GREEN,
                  color: "white",
                  borderRadius: 9999,
                  fontSize: 13,
                  fontWeight: 700,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                Schedule a Visit
              </a>
              <a
                href="/software"
                className="program-btn"
                style={{
                  height: 48,
                  padding: "0 24px",
                  background: "transparent",
                  border: `1px solid ${GREEN}`,
                  color: GREEN,
                  borderRadius: 9999,
                  fontSize: 13,
                  fontWeight: 700,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                Learn About Agnes CAG
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* TRANSITION BAND — bridges into Life After the IEP */}
      <div style={{ background: CREAM, padding: "32px 24px", textAlign: "center" }}>
        <p
          style={{
            fontSize: 14,
            color: MUTED,
            fontStyle: "italic",
            margin: 0,
            lineHeight: 1.6,
          }}
        >
          We also created a free resource for every Georgia family navigating
          life after the IEP.
        </p>
        <div style={{ fontSize: 20, color: GREEN, marginTop: 8 }}>↓</div>
      </div>

      {/* SECTION 1 — HERO */}
      <section
        style={{
          background: CREAM,
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          position: "relative",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: "40px clamp(20px, 6vw, 80px) 80px",
          }}
        >
          <div style={{ maxWidth: 760 }}>
            <h1
              style={{
                fontSize: "clamp(2.6rem, 7vw, 4.75rem)",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                lineHeight: 1.05,
                color: DARK,
                margin: "0 0 24px",
              }}
            >
              Life After the IEP.
            </h1>
            <p
              style={{
                fontSize: "clamp(1.1rem, 2.4vw, 1.5rem)",
                color: MUTED,
                lineHeight: 1.5,
                margin: "0 0 40px",
              }}
            >
              Helping Georgia families navigate adult disability services with
              confidence.
            </p>
            <div
              style={{
                display: "flex",
                gap: 16,
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              <a
                href="#contact"
                style={{
                  background: GREEN,
                  color: "white",
                  padding: "16px 32px",
                  borderRadius: 14,
                  fontSize: 17,
                  fontWeight: 700,
                }}
              >
                Get Your Free Guide
              </a>
              <a
                href="#providers"
                style={{
                  background: "transparent",
                  color: DARK,
                  padding: "16px 32px",
                  borderRadius: 14,
                  fontSize: 17,
                  fontWeight: 700,
                  border: `1px solid ${BORDER}`,
                }}
              >
                I am a Provider
              </a>
            </div>
            <p style={{ marginTop: 24, fontSize: 14, color: MUTED }}>
              Free. No spam. No sales pressure.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2 — THE MOMENT */}
      <section style={{ ...sectionPad, background: "#FFFFFF" }}>
        <div style={{ ...maxWrap, maxWidth: 780, textAlign: "center" }}>
          <p
            style={{
              fontSize: "clamp(1.3rem, 3vw, 1.9rem)",
              color: DARK,
              lineHeight: 1.5,
              fontWeight: 500,
              margin: "0 0 40px",
            }}
          >
            Every year in Georgia thousands of students with IDD graduate from
            high school.
          </p>
          <blockquote
            style={{
              borderLeft: `4px solid ${GREEN}`,
              paddingLeft: 28,
              margin: "0 0 40px",
              textAlign: "left",
            }}
          >
            <p
              style={{
                fontSize: "clamp(1.6rem, 4vw, 2.5rem)",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: DARK,
                lineHeight: 1.25,
                margin: 0,
              }}
            >
              &ldquo;On Friday they had a classroom. On Monday they have
              nothing.&rdquo;
            </p>
          </blockquote>
          <p
            style={{
              fontSize: "clamp(1.05rem, 2.2vw, 1.25rem)",
              color: MUTED,
              lineHeight: 1.6,
              margin: 0,
            }}
          >
            Most families are completely unprepared. We were too. That is why we
            built this.
          </p>
        </div>
      </section>

      {/* SECTION 3 — THREE PATHS */}
      <section style={{ ...sectionPad, background: CREAM }}>
        <div style={maxWrap}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div style={eyebrow}>Where are you today?</div>
            <h2
              style={{
                fontSize: "clamp(1.9rem, 4vw, 2.75rem)",
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: DARK,
                margin: 0,
              }}
            >
              Start where you are
            </h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 24,
            }}
          >
            {[
              {
                icon: "🎓",
                title: "Just graduated?",
                body: "The school supports have ended and you are not sure what comes next. Start here to understand your options and first steps.",
              },
              {
                icon: "⏳",
                title: "On the waiting list?",
                body: "You have applied for a NOW or COMP waiver and you are waiting. Learn what to do while you wait and how to prepare.",
              },
              {
                icon: "🌱",
                title: "Ready for day program?",
                body: "You are looking for a meaningful day program with community, structure, and support. Let us help you find the right fit.",
              },
            ].map((card) => (
              <div
                key={card.title}
                style={{
                  background: "#FFFFFF",
                  border: `1px solid ${BORDER}`,
                  borderRadius: 20,
                  padding: 32,
                }}
              >
                <div style={{ fontSize: 40, marginBottom: 20 }}>
                  {card.icon}
                </div>
                <h3
                  style={{
                    fontSize: 22,
                    fontWeight: 700,
                    color: DARK,
                    margin: "0 0 12px",
                  }}
                >
                  {card.title}
                </h3>
                <p
                  style={{
                    fontSize: 16,
                    color: MUTED,
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  {card.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — FREE RESOURCES */}
      <section
        style={{ ...sectionPad, background: "#EDF2ED" }}
        id="resources"
      >
        <div style={maxWrap}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div style={eyebrow}>Free resources</div>
            <h2
              style={{
                fontSize: "clamp(1.9rem, 4vw, 2.75rem)",
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: DARK,
                margin: "0 0 16px",
              }}
            >
              Tools to help you move forward
            </h2>
            <p
              style={{
                fontSize: 17,
                color: MUTED,
                maxWidth: 560,
                margin: "0 auto",
                lineHeight: 1.6,
              }}
            >
              Practical, plain-language guides built by people who have walked
              this road.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 20,
            }}
          >
            {[
              {
                icon: "✅",
                title: "Eligibility Quiz",
                body: "Find out which services and waivers your loved one may qualify for.",
              },
              {
                icon: "📘",
                title: "Waiver Guide",
                body: "Understand NOW and COMP waivers and how to apply in Georgia.",
              },
              {
                icon: "🗓️",
                title: "Transition Checklist",
                body: "A month-by-month plan for the years before graduation.",
              },
              {
                icon: "📍",
                title: "County Resources",
                body: "Support coordination agencies and services near you.",
              },
            ].map((tile) => (
              <div
                key={tile.title}
                style={{
                  background: "#FFFFFF",
                  border: `1px solid ${BORDER}`,
                  borderRadius: 18,
                  padding: 28,
                }}
              >
                <div style={{ fontSize: 32, marginBottom: 16 }}>
                  {tile.icon}
                </div>
                <h3
                  style={{
                    fontSize: 19,
                    fontWeight: 700,
                    color: DARK,
                    margin: "0 0 10px",
                  }}
                >
                  {tile.title}
                </h3>
                <p
                  style={{
                    fontSize: 15,
                    color: MUTED,
                    lineHeight: 1.55,
                    margin: 0,
                  }}
                >
                  {tile.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 — ABOUT DOLLY'S */}
      <section style={{ ...sectionPad, background: "#FFFFFF" }} id="about">
        <div
          style={{
            ...maxWrap,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: 56,
            alignItems: "center",
          }}
        >
          <div>
            <div style={eyebrow}>About us</div>
            <h2
              style={{
                fontSize: "clamp(1.9rem, 4vw, 2.75rem)",
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: DARK,
                margin: "0 0 24px",
              }}
            >
              Built by a Georgia day program
            </h2>
            <p
              style={{
                fontSize: 17,
                color: MUTED,
                lineHeight: 1.7,
                margin: "0 0 20px",
              }}
            >
              Dolly&apos;s Day Program is a DBHDD-certified adult day program in
              Georgia serving adults with intellectual and developmental
              disabilities. We provide structured activities, community access,
              and genuine connection every weekday.
            </p>
            <p
              style={{
                fontSize: 17,
                color: MUTED,
                lineHeight: 1.7,
                margin: 0,
              }}
            >
              Along the way we built Agnes CAG, an AI-powered documentation
              platform for IDD providers. This site — and Agnes, your guide — is
              how we share what we have learned with the families who need it
              most.
            </p>
          </div>
          <div
            style={{
              background: CREAM,
              border: `1px solid ${BORDER}`,
              borderRadius: 24,
              aspectRatio: "4 / 3",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: MUTED,
              fontSize: 15,
              minHeight: 260,
            }}
          >
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>📷</div>
              Photo of Dolly&apos;s Day Program
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 — FOR PROVIDERS */}
      <section
        style={{ ...sectionPad, background: DARK_GREEN, color: "#FFFFFF" }}
        id="providers"
      >
        <div style={maxWrap}>
          <div style={{ maxWidth: 640, marginBottom: 48 }}>
            <div style={{ ...eyebrow, color: "#A9C7B2" }}>For providers</div>
            <h2
              style={{
                fontSize: "clamp(1.9rem, 4vw, 2.75rem)",
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: "#FFFFFF",
                margin: "0 0 16px",
              }}
            >
              Agnes CAG for IDD providers
            </h2>
            <p
              style={{
                fontSize: 18,
                color: "#D6E3D9",
                lineHeight: 1.6,
                margin: 0,
              }}
            >
              AI-powered documentation built by a day program, for day programs.
              Spend less time on paperwork and more time with the people you
              serve.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 24,
              marginBottom: 48,
            }}
          >
            {[
              {
                title: "Faster documentation",
                body: "Generate compliant progress notes and ISP documentation in a fraction of the time.",
              },
              {
                title: "DBHDD-aligned",
                body: "Built around Georgia DBHDD requirements so your records stay audit-ready.",
              },
              {
                title: "Person-centered",
                body: "Keep the focus on outcomes and goals that matter to each individual.",
              },
            ].map((f) => (
              <div
                key={f.title}
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.14)",
                  borderRadius: 18,
                  padding: 28,
                }}
              >
                <h3
                  style={{
                    fontSize: 20,
                    fontWeight: 700,
                    color: "#FFFFFF",
                    margin: "0 0 10px",
                  }}
                >
                  {f.title}
                </h3>
                <p
                  style={{
                    fontSize: 15,
                    color: "#C7D8CB",
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  {f.body}
                </p>
              </div>
            ))}
          </div>

          <a
            href="#contact"
            style={{
              display: "inline-block",
              background: "#FFFFFF",
              color: DARK_GREEN,
              padding: "16px 32px",
              borderRadius: 14,
              fontSize: 17,
              fontWeight: 700,
            }}
          >
            Request a Demo
          </a>
        </div>
      </section>

      {/* SECTION 7 — INQUIRY FORM */}
      <section style={{ ...sectionPad, background: CREAM }} id="contact">
        <div style={maxWrap}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div style={eyebrow}>Get in touch</div>
            <h2
              style={{
                fontSize: "clamp(1.9rem, 4vw, 2.75rem)",
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: DARK,
                margin: "0 0 16px",
              }}
            >
              Let us help you take the next step
            </h2>
            <p
              style={{
                fontSize: 17,
                color: MUTED,
                maxWidth: 560,
                margin: "0 auto",
                lineHeight: 1.6,
              }}
            >
              Whether you are a family finding your way or a provider exploring
              Agnes CAG, we would love to hear from you.
            </p>
          </div>
          <InquiryForm />
        </div>
      </section>

      {/* SECTION 8 — FOOTER */}
      <footer
        style={{
          background: DARK,
          color: "#FFFFFF",
          padding: "56px clamp(20px, 6vw, 80px)",
        }}
      >
        <div
          style={{
            ...maxWrap,
            display: "flex",
            flexWrap: "wrap",
            gap: 24,
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Wordmark light />
          <nav
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 24,
              fontSize: 15,
              color: "#C7C7C7",
            }}
          >
            <a href="#resources">Resources</a>
            <a href="#about">About</a>
            <a href="#providers">For Providers</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
        <div
          style={{
            ...maxWrap,
            marginTop: 32,
            paddingTop: 24,
            borderTop: "1px solid rgba(255,255,255,0.12)",
            fontSize: 13,
            color: "#9A9A9A",
            lineHeight: 1.6,
          }}
        >
          <p style={{ margin: "0 0 6px" }}>
            © {new Date().getFullYear()} Dolly&apos;s Day Program &amp; Agnes
            CAG. All rights reserved.
          </p>
          <p style={{ margin: 0 }}>
            Agnes provides general information about Georgia IDD services and is
            not a substitute for legal or medical advice.
          </p>
        </div>
      </footer>
    </main>
  );
}
