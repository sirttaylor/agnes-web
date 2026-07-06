import Link from "next/link";
import { PhotoSlideshow } from "@/components/photo-slideshow";
import { InquiryForm } from "@/components/inquiry-form";

const GREEN = "#4A7C59";
const CREAM = "#F7F5F0";
const DARK = "#0C0B09";
const BEIGE = "#C4B99A";
const TEXT = "#1A1A1A";
const MUTED = "#5A5A5A";
const BORDER = "#E8E4DC";

const sectionPad: React.CSSProperties = {
  padding: "clamp(56px, 8vw, 100px) clamp(20px, 6vw, 80px)",
};
const wrap: React.CSSProperties = { maxWidth: 1120, margin: "0 auto", width: "100%" };
const eyebrow = (color: string): React.CSSProperties => ({
  textTransform: "uppercase",
  letterSpacing: "0.12em",
  fontSize: 12,
  fontWeight: 700,
  color,
  marginBottom: 14,
});
const h2: React.CSSProperties = {
  fontSize: "clamp(1.8rem, 4vw, 2.7rem)",
  fontWeight: 800,
  letterSpacing: "-0.02em",
  lineHeight: 1.12,
  margin: 0,
};

export default function Home() {
  return (
    <main style={{ background: "#FFFFFF" }}>
      {/* SECTION 1 — SPLIT HERO: intro left, photo slideshow right */}
      <section className="hero-split" style={{ background: CREAM }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "clamp(44px, 6vw, 88px) clamp(24px, 5vw, 72px)",
            position: "relative",
          }}
        >
          {/* Section heading — leaf + Dolly's Day Program (moved out of the banner) */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
            <span style={{ fontSize: 40 }}>🌿</span>
            <span
              style={{
                fontSize: "clamp(1.6rem, 3.4vw, 2.3rem)",
                fontWeight: 800,
                letterSpacing: "-0.02em",
                lineHeight: 1.05,
              }}
            >
              <span style={{ fontStyle: "italic", color: GREEN }}>Dolly&apos;s</span>{" "}
              <span style={{ color: TEXT }}>Day Program</span>
            </span>
          </div>

          <div style={{ marginBottom: 20 }}>
            <span
              style={{
                display: "inline-block",
                background: "#EAF3DE",
                color: GREEN,
                borderRadius: 9999,
                padding: "6px 16px",
                fontSize: 13,
                fontWeight: 600,
              }}
            >
              📍 Winder, Georgia · DBHDD Region 2
            </span>
          </div>
          <h1
            style={{
              fontSize: "clamp(2.1rem, 4.6vw, 3.4rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: TEXT,
              lineHeight: 1.08,
              margin: "0 0 20px",
              maxWidth: 520,
            }}
          >
            A warm community for adults with IDD in Georgia.
          </h1>
          <p
            style={{
              fontSize: 16,
              color: MUTED,
              lineHeight: 1.75,
              margin: "0 0 28px",
              maxWidth: 500,
            }}
          >
            Dolly&apos;s Day Program is a DBHDD-certified adult day program in
            Winder serving adults with intellectual and developmental
            disabilities. We offer meaningful activities, genuine relationships,
            community access, and a staff team that truly cares.
          </p>

          <div style={{ display: "flex", gap: 36, marginBottom: 30, flexWrap: "wrap" }}>
            {[
              ["14+", "individuals supported daily"],
              ["DBHDD", "certified program"],
              ["Winder, GA", "Barrow County · Region 2"],
            ].map((s) => (
              <div key={s[1]}>
                <div style={{ fontSize: 26, fontWeight: 800, color: GREEN }}>{s[0]}</div>
                <div style={{ fontSize: 11, color: "#8A8A8A" }}>{s[1]}</div>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <Link
              href="/program"
              style={{
                background: GREEN,
                color: "white",
                padding: "14px 26px",
                borderRadius: 9999,
                fontSize: 15,
                fontWeight: 700,
              }}
            >
              Learn About Our Program
            </Link>
            <Link
              href="/program#contact?interest=visit"
              style={{
                background: "transparent",
                color: GREEN,
                border: `1px solid ${GREEN}`,
                padding: "14px 26px",
                borderRadius: 9999,
                fontSize: 15,
                fontWeight: 700,
              }}
            >
              Schedule a Visit
            </Link>
          </div>
        </div>

        {/* RIGHT — photo slideshow */}
        <div className="hero-photo">
          <PhotoSlideshow />
        </div>
      </section>

      {/* SECTION 2 — QUICK ABOUT STRIP */}
      <section style={{ background: "#FFFFFF", padding: "0 clamp(16px, 5vw, 60px)" }}>
        <div
          style={{
            ...wrap,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            borderBottom: `1px solid ${BORDER}`,
          }}
        >
          {[
            ["📍", "Winder, Georgia", "30 Piedmont Dr, Barrow County"],
            ["🏛️", "DBHDD Region 2", "State certified day program"],
            ["👥", "IDD Community", "Intellectual & developmental disabilities"],
            ["🌿", "Powered by SIS+ Agnes", "AI-assisted care documentation"],
          ].map((s, i, arr) => (
            <div
              key={s[1]}
              style={{
                padding: 24,
                borderRight: i < arr.length - 1 ? `1px solid ${BORDER}` : "none",
              }}
            >
              <div style={{ fontSize: 28, color: GREEN, marginBottom: 10 }}>{s[0]}</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: TEXT, marginBottom: 4 }}>
                {s[1]}
              </div>
              <div style={{ fontSize: 11, color: "#8A8A8A", lineHeight: 1.5 }}>{s[2]}</div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3 — SHORT ABOUT */}
      <section style={{ background: "#FFFFFF", ...sectionPad }}>
        <div style={{ ...wrap, maxWidth: 760, textAlign: "center" }}>
          <div style={eyebrow(GREEN)}>About Dolly&apos;s Day Program</div>
          <h2 style={{ ...h2, color: TEXT, marginBottom: 20 }}>
            More than a program. A community.
          </h2>
          <p style={{ ...pStyle, fontSize: 18 }}>
            Dolly&apos;s Day Program is a DBHDD-certified Adult Day Support program at
            30 Piedmont Drive in Winder, Georgia — part of DBHDD Region 2, serving
            adults with intellectual and developmental disabilities across Barrow
            County and surrounding communities.
          </p>
          <p style={{ ...pStyle, fontSize: 18, marginBottom: 28 }}>
            We use SIS+ Agnes, our AI-powered care documentation platform, so our
            staff spend less time on paperwork and more time with the people they
            support.
          </p>
          <Link
            href="/program"
            style={{
              display: "inline-block",
              background: GREEN,
              color: "white",
              padding: "14px 28px",
              borderRadius: 9999,
              fontSize: 15,
              fontWeight: 700,
            }}
          >
            Explore the Day Program →
          </Link>
        </div>
      </section>

      {/* SECTION 5 — OUR LOCATION */}
      <section style={{ background: "#FFFFFF", ...sectionPad }}>
        <div style={wrap}>
          <div style={{ marginBottom: 40 }}>
            <div style={eyebrow(GREEN)}>Find Us</div>
            <h2 style={{ ...h2, color: TEXT }}>Located in Winder, Georgia</h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 40,
              alignItems: "stretch",
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 17,
                  color: TEXT,
                  lineHeight: 1.7,
                  fontWeight: 600,
                  marginBottom: 20,
                }}
              >
                Dolly&apos;s Day Program
                <br />
                30 Piedmont Drive
                <br />
                Winder, GA 30680
                <br />
                <span style={{ fontWeight: 400, color: MUTED }}>
                  DBHDD Region 2 · Barrow County
                </span>
              </div>
              <p style={{ ...pStyle, marginBottom: 20 }}>
                We serve individuals from Barrow County and surrounding communities.
                Transportation assistance available.
              </p>
              <div style={{ fontSize: 15, color: TEXT, lineHeight: 1.8, marginBottom: 24 }}>
                <div>📞 <span style={{ color: MUTED }}>Phone: (coming soon)</span></div>
                <div>✉️ <span style={{ color: MUTED }}>Email: (coming soon)</span></div>
              </div>
              <Link
                href="/program#contact?interest=visit"
                style={{
                  display: "inline-block",
                  background: GREEN,
                  color: "white",
                  padding: "14px 28px",
                  borderRadius: 12,
                  fontSize: 15,
                  fontWeight: 700,
                }}
              >
                Schedule a Visit
              </Link>
            </div>

            {/* Map placeholder */}
            <a
              href="https://maps.google.com/?q=30+Piedmont+Dr+Winder+GA+30680"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 12,
                minHeight: 320,
                borderRadius: 20,
                border: `1px solid ${BORDER}`,
                background:
                  "linear-gradient(135deg, #EDF2ED 0%, #E3EBF0 100%)",
                color: TEXT,
                textAlign: "center",
                padding: 24,
              }}
            >
              <span style={{ fontSize: 46 }}>📍</span>
              <span style={{ fontSize: 16, fontWeight: 700 }}>
                30 Piedmont Dr, Winder, GA 30680
              </span>
              <span
                style={{
                  fontSize: 14,
                  fontWeight: 700,
                  color: GREEN,
                  borderBottom: `2px solid ${GREEN}`,
                }}
              >
                Get Directions →
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 9 — CONTACT FORM */}
      <section id="contact" style={{ background: "#FFFFFF", ...sectionPad }}>
        <div style={wrap}>
          <div style={{ textAlign: "center", marginBottom: 44 }}>
            <div style={eyebrow(GREEN)}>Get in touch</div>
            <h2 style={{ ...h2, color: TEXT, marginBottom: 16 }}>
              Get in Touch With Dolly&apos;s Day Program
            </h2>
            <p
              style={{
                fontSize: 17,
                color: MUTED,
                maxWidth: 620,
                margin: "0 auto",
                lineHeight: 1.6,
              }}
            >
              Whether you are a family exploring options, an individual looking for a
              community, or a provider interested in SIS+ Agnes, we would love to hear
              from you.
            </p>
          </div>
          <InquiryForm />
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: DARK, color: "white", padding: "56px clamp(20px, 6vw, 80px) 40px" }}>
        <div
          style={{
            ...wrap,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 40,
          }}
        >
          {/* Column 1 — brand + address */}
          <div>
            <div style={{ fontSize: 24, marginBottom: 10 }}>🌿</div>
            <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 10 }}>
              <span style={{ fontStyle: "italic", color: GREEN }}>Dolly&apos;s</span>{" "}
              <span>Day Program</span>
            </div>
            <div style={{ fontSize: 12, color: "#9A9A9A", lineHeight: 1.8 }}>
              30 Piedmont Drive
              <br />
              Winder, GA 30680
              <br />
              DBHDD Region 2 · Barrow County
            </div>
          </div>

          {/* Column 2 — For Families */}
          <FooterCol
            title="For Families"
            links={[
              ["IDD / DBHDD", "/diagnoses"],
              ["Waiver Guide", "/waivers"],
              ["Take the Quiz", "/quiz"],
              ["Transition Checklist", "/transition"],
              ["Find Resources", "/resources"],
              ["FAQ", "/faq"],
              ["Blog", "/blog"],
            ]}
          />

          {/* Column 3 — Our Program */}
          <FooterCol
            title="Our Program"
            links={[
              ["About Us", "/program"],
              ["Activities", "/program#activities"],
              ["How to Join", "/program#join"],
              ["Location", "/program#location"],
              ["Contact", "/#contact"],
            ]}
          />

          {/* Column 4 — SIS+ Agnes */}
          <div>
            <div style={footerTitle}>SIS+ Agnes</div>
            <p style={{ fontSize: 13, color: "#9A9A9A", lineHeight: 1.6, margin: "0 0 12px" }}>
              AI documentation for IDD providers
            </p>
            <Link href="/software" style={{ fontSize: 14, color: BEIGE, fontWeight: 700 }}>
              Learn more →
            </Link>
          </div>
        </div>

        <div
          style={{
            ...wrap,
            marginTop: 40,
            paddingTop: 24,
            borderTop: "1px solid rgba(255,255,255,0.12)",
            fontSize: 12,
            color: "#9A9A9A",
            textAlign: "center",
          }}
        >
          © {new Date().getFullYear()} Dolly&apos;s Day Program. Powered by SIS+ Agnes.
        </div>
      </footer>
    </main>
  );
}

const pStyle: React.CSSProperties = {
  fontSize: 16,
  color: MUTED,
  lineHeight: 1.75,
  margin: "0 0 16px",
};

const footerTitle: React.CSSProperties = {
  fontSize: 13,
  fontWeight: 700,
  color: "white",
  marginBottom: 14,
};

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: [string, string][];
}) {
  return (
    <div>
      <div style={footerTitle}>{title}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
        {links.map(([label, href]) => (
          <Link key={href + label} href={href} style={{ fontSize: 13, color: "#C7C7C7" }}>
            {label}
          </Link>
        ))}
      </div>
    </div>
  );
}

// (IDD-art tiles relocated to the IDD / DBHDD page — app/diagnoses/page.tsx)
