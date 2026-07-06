import Link from "next/link";
import { PhotoSlideshow } from "@/components/photo-slideshow";
import { InquiryForm } from "@/components/inquiry-form";
import {
  InfinityMark,
  CommunityMark,
  ConnectionMark,
  BloomMark,
  HeartMark,
  SymbolRibbon,
} from "@/components/idd-art";

const GREEN = "#4A7C59";
const CREAM = "#F7F5F0";
const DARK = "#0C0B09";
const BEIGE = "#C4B99A";
const AMBER = "#D4844A";
const BLUE = "#4A7A9B";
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

const schedule = [
  ["8:30 AM", "Arrival and morning check-in"],
  ["9:00 AM", "Morning group activity"],
  ["10:30 AM", "Skill-building sessions"],
  ["12:00 PM", "Lunch together"],
  ["1:00 PM", "Community outing or afternoon activity"],
  ["3:00 PM", "Wind-down and reflection"],
  ["3:30 PM", "Departure"],
];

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

      {/* SECTION 1.5 — THIS PLACE IS FOR YOU (IDD focus) */}
      <section style={{ background: "#FFFFFF", ...sectionPad }}>
        <div style={{ ...wrap, textAlign: "center" }}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
            <InfinityMark size={132} />
          </div>
          <div style={eyebrow(AMBER)}>For every kind of mind</div>
          <h2 style={{ ...h2, color: TEXT, maxWidth: 720, margin: "0 auto 18px" }}>
            This place is for you.
          </h2>
          <p
            style={{
              fontSize: 18,
              color: MUTED,
              lineHeight: 1.7,
              maxWidth: 620,
              margin: "0 auto 44px",
            }}
          >
            At Dolly&apos;s Day Program you can make friends, learn new skills, go
            on trips in the community, and have fun every day. However you think,
            move, or communicate — you belong here.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
              gap: 20,
            }}
          >
            {[
              { mark: <CommunityMark size={120} />, title: "You belong", body: "A community that welcomes exactly who you are.", bg: "#F0F5F1" },
              { mark: <ConnectionMark size={120} />, title: "Make friends", body: "Real friendships and people who are glad to see you.", bg: "#EDF2F6" },
              { mark: <BloomMark size={104} />, title: "Grow every day", body: "Learn new skills at your own pace, your own way.", bg: "#FBF1E8" },
              { mark: <HeartMark size={100} />, title: "You are valued", body: "Your gifts, your voice, and your choices matter here.", bg: "#F7EEEC" },
            ].map((c) => (
              <div
                key={c.title}
                className="lift-card"
                style={{
                  background: c.bg,
                  border: `1px solid ${BORDER}`,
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
                <h3 style={{ fontSize: 20, fontWeight: 800, color: TEXT, margin: "0 0 8px" }}>
                  {c.title}
                </h3>
                <p style={{ fontSize: 14, color: MUTED, lineHeight: 1.6, margin: 0 }}>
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

      {/* SECTION 3 — WHO WE ARE */}
      <section style={{ background: "#FFFFFF", ...sectionPad }}>
        <div
          style={{
            ...wrap,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: 56,
            alignItems: "center",
          }}
        >
          <div>
            <div style={eyebrow(GREEN)}>About Dolly&apos;s Day Program</div>
            <h2 style={{ ...h2, color: TEXT, marginBottom: 24 }}>
              More than a program. A community.
            </h2>
            <p style={pStyle}>
              Dolly&apos;s Day Program is a DBHDD-certified Adult Day Support program
              located at 30 Piedmont Drive in Winder, Georgia. We are proud to be
              part of DBHDD Region 2, serving adults with intellectual and
              developmental disabilities in Barrow County and surrounding
              communities.
            </p>
            <p style={pStyle}>
              Our program was founded on a simple belief: every person with IDD
              deserves a full life. Not just a place to go during the day, but a
              community where they are known by name, celebrated for who they are,
              and supported to grow in ways that matter to them.
            </p>
            <p style={pStyle}>
              We use SIS+ Agnes, our AI-powered care documentation platform, to
              ensure every individual&apos;s goals, health, and progress are tracked
              with precision and care. This means our staff spend less time on
              paperwork and more time with the people they support.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 24 }}>
              {[
                "DBHDD certified and compliant",
                "Located in Winder, Georgia serving Barrow County and surrounding areas",
                "Powered by SIS+ Agnes AI documentation",
                "Family-centered approach",
              ].map((f) => (
                <div key={f} style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <span
                    style={{
                      flexShrink: 0,
                      width: 24,
                      height: 24,
                      borderRadius: "50%",
                      background: GREEN,
                      color: "white",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 13,
                      fontWeight: 700,
                    }}
                  >
                    ✓
                  </span>
                  <span style={{ fontSize: 15, color: TEXT }}>{f}</span>
                </div>
              ))}
            </div>
          </div>
          <div
            style={{
              background: "#EDE8E0",
              minHeight: 400,
              borderRadius: 20,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#9a917f",
              fontSize: 15,
            }}
          >
            Program photos coming soon
          </div>
        </div>
      </section>

      {/* SECTION 4 — WHAT WE DO */}
      <section style={{ background: CREAM, ...sectionPad }}>
        <div style={wrap}>
          <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 52px" }}>
            <div style={eyebrow(GREEN)}>Our Program</div>
            <h2 style={{ ...h2, color: TEXT }}>
              A full day of meaningful activity and connection.
            </h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 24,
            }}
          >
            {[
              ["🎨", "Creative Arts", "Painting, music, drama, and creative expression activities that celebrate each person's unique talents."],
              ["🚌", "Community Outings", "Regular trips into the community for shopping, dining, recreation, and civic participation."],
              ["🎯", "Life Skills", "Daily living skills, communication practice, and goal-focused activities tied to each person's ISP."],
            ].map((c) => (
              <div
                key={c[1]}
                style={{
                  background: "#FFFFFF",
                  border: `1px solid ${BORDER}`,
                  borderRadius: 20,
                  padding: 32,
                }}
              >
                <div style={{ fontSize: 38, marginBottom: 18 }}>{c[0]}</div>
                <h3 style={{ fontSize: 21, fontWeight: 700, color: TEXT, margin: "0 0 10px" }}>
                  {c[1]}
                </h3>
                <p style={{ fontSize: 15, color: MUTED, lineHeight: 1.6, margin: 0 }}>{c[2]}</p>
              </div>
            ))}
          </div>

          {/* Daily schedule */}
          <div
            style={{
              marginTop: 48,
              background: "#FFFFFF",
              border: `1px solid ${BORDER}`,
              borderRadius: 20,
              padding: "clamp(28px, 5vw, 44px)",
              maxWidth: 720,
              marginInline: "auto",
            }}
          >
            <h3 style={{ fontSize: 22, fontWeight: 800, color: TEXT, margin: "0 0 24px" }}>
              A Typical Day at Dolly&apos;s
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
              {schedule.map(([time, act], i) => (
                <div
                  key={time}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "110px 1fr",
                    gap: 16,
                    padding: "14px 0",
                    borderBottom: i < schedule.length - 1 ? `1px solid ${BORDER}` : "none",
                    alignItems: "baseline",
                  }}
                >
                  <span style={{ fontSize: 14, fontWeight: 700, color: GREEN }}>{time}</span>
                  <span style={{ fontSize: 16, color: TEXT }}>{act}</span>
                </div>
              ))}
            </div>
          </div>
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

      {/* SECTION 6 — FOR FAMILIES */}
      <section
        id="families"
        style={{
          background: "linear-gradient(135deg, #4A7C59 0%, #2D5A3E 100%)",
          color: "white",
          ...sectionPad,
        }}
      >
        <div style={{ ...wrap, maxWidth: 820 }}>
          <div style={eyebrow(BEIGE)}>Georgia Families</div>
          <h2 style={{ ...h2, color: "white", marginBottom: 24 }}>Life After the IEP.</h2>
          <p style={{ fontSize: 18, color: "rgba(255,255,255,0.9)", lineHeight: 1.7, margin: "0 0 16px" }}>
            Every year thousands of students with IDD graduate from high school in
            Georgia and their families face a difficult question: what comes next?
          </p>
          <p style={{ fontSize: 18, color: "rgba(255,255,255,0.9)", lineHeight: 1.7, margin: "0 0 32px" }}>
            We created free resources to help Georgia families navigate DBHDD
            services, waivers, and the transition to adult life.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {[
              ["Eligibility Quiz →", "/quiz"],
              ["Waiver Guide →", "/waivers"],
              ["Transition Checklist →", "/transition"],
              ["County Resources →", "/resources"],
            ].map(([label, href]) => (
              <Link
                key={href}
                href={href}
                style={{
                  background: "white",
                  color: GREEN,
                  border: `1px solid white`,
                  borderRadius: 9999,
                  padding: "11px 20px",
                  fontSize: 14,
                  fontWeight: 700,
                }}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7 — IDD ART AND CULTURE */}
      <section style={{ background: DARK, ...sectionPad }}>
        <div style={wrap}>
          <div style={{ maxWidth: 680, marginBottom: 44 }}>
            <div style={eyebrow(BEIGE)}>The IDD Community</div>
            <h2 style={{ ...h2, color: "white", marginBottom: 18 }}>Disability is diversity.</h2>
            <p style={{ fontSize: 17, color: "rgba(255,255,255,0.7)", lineHeight: 1.7, margin: 0 }}>
              Intellectual and developmental disabilities are part of the full
              spectrum of human experience. At Dolly&apos;s Day Program we celebrate
              every person&apos;s unique way of being in the world.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 20,
            }}
          >
            <ArtTile bg={GREEN} label="Community" art="community" />
            <ArtTile bg={AMBER} label="Individuality" art="zigzag" />
            <ArtTile bg={BLUE} label="Connection" art="rings" />
            <ArtTile bg={CREAM} label="Growth" art="radiate" dark />
          </div>
        </div>
      </section>

      {/* SECTION 8 — SIS+ AGNES FOR PROVIDERS */}
      <section style={{ background: CREAM, ...sectionPad }}>
        <div style={{ ...wrap, maxWidth: 860, textAlign: "center" }}>
          <div style={eyebrow(GREEN)}>For IDD Providers</div>
          <h2 style={{ ...h2, color: TEXT, marginBottom: 12 }}>SIS+ Agnes</h2>
          <p
            style={{
              fontSize: 18,
              color: MUTED,
              lineHeight: 1.6,
              maxWidth: 560,
              margin: "0 auto 32px",
            }}
          >
            The AI documentation platform built inside a real day program.
          </p>
          <div
            style={{
              display: "flex",
              gap: 12,
              flexWrap: "wrap",
              justifyContent: "center",
              marginBottom: 36,
            }}
          >
            {[
              "🎙️ Voice Documentation",
              "🧠 Behavioral Prediction",
              "📋 DBHDD Compliance",
              "🎯 ISP Goal Tracking",
              "👨‍👩‍👧 Family Portal",
              "⚡ Real-Time Intelligence",
            ].map((chip) => (
              <span
                key={chip}
                style={{
                  background: "#FFFFFF",
                  border: `1px solid ${BORDER}`,
                  borderRadius: 9999,
                  padding: "11px 20px",
                  fontSize: 14,
                  fontWeight: 600,
                  color: TEXT,
                }}
              >
                {chip}
              </span>
            ))}
          </div>
          <Link
            href="/software#demo"
            style={{
              display: "inline-block",
              background: DARK,
              color: "white",
              padding: "15px 30px",
              borderRadius: 12,
              fontSize: 16,
              fontWeight: 700,
            }}
          >
            Request a Demo
          </Link>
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
              ["Waiver Guide", "/waivers"],
              ["Take the Quiz", "/quiz"],
              ["Transition Checklist", "/transition"],
              ["Find Resources", "/resources"],
              ["Diagnoses", "/diagnoses"],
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

function ArtTile({
  bg,
  label,
  art,
  dark = false,
}: {
  bg: string;
  label: string;
  art: "community" | "zigzag" | "rings" | "radiate";
  dark?: boolean;
}) {
  const color = dark ? TEXT : "white";
  const line = dark ? "rgba(12,11,9,0.10)" : "rgba(255,255,255,0.22)";
  return (
    <div
      style={{
        position: "relative",
        overflow: "hidden",
        height: 200,
        borderRadius: 20,
        background: bg,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 12,
      }}
    >
      {/* decorative art layer */}
      {art === "community" && (
        <div style={{ position: "absolute", inset: 0 }}>
          <Circle size={90} top="50%" left="50%" border={line} />
          <Circle size={26} top="24%" left="26%" fill={line} />
          <Circle size={26} top="24%" left="74%" fill={line} />
          <Circle size={26} top="76%" left="26%" fill={line} />
          <Circle size={26} top="76%" left="74%" fill={line} />
        </div>
      )}
      {art === "zigzag" && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `repeating-linear-gradient(45deg, ${line} 0 6px, transparent 6px 22px)`,
          }}
        />
      )}
      {art === "rings" && (
        <div style={{ position: "absolute", inset: 0 }}>
          <Circle size={80} top="50%" left="40%" border={line} thick />
          <Circle size={80} top="50%" left="60%" border={line} thick />
        </div>
      )}
      {art === "radiate" && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `repeating-conic-gradient(from 0deg at 50% 50%, ${line} 0deg 3deg, transparent 3deg 18deg)`,
          }}
        />
      )}

      <span style={{ position: "relative", fontSize: 18, fontWeight: 800, color }}>
        {label}
      </span>
    </div>
  );
}

function Circle({
  size,
  top,
  left,
  fill,
  border,
  thick = false,
}: {
  size: number;
  top: string;
  left: string;
  fill?: string;
  border?: string;
  thick?: boolean;
}) {
  return (
    <div
      style={{
        position: "absolute",
        top,
        left,
        width: size,
        height: size,
        transform: "translate(-50%, -50%)",
        borderRadius: "50%",
        background: fill || "transparent",
        border: border ? `${thick ? 3 : 2}px solid ${border}` : "none",
      }}
    />
  );
}
