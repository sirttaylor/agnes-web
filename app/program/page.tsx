import type { Metadata } from "next";
import { ProgramContactForm } from "@/components/program-contact-form";
import { InfinityMark, SymbolRibbon } from "@/components/idd-art";

export const metadata: Metadata = {
  title: "Dolly's Day Program — Adult Day Support in Winder, Georgia",
  description:
    "Dolly's Day Program is a DBHDD-certified Adult Day Support program in Winder, Georgia (Region 2) serving adults with intellectual and developmental disabilities.",
};

const GREEN = "#4A7C59";
const DEEP = "#2D5A3E";
const CREAM = "#F7F5F0";
const TEXT = "#1A1A1A";
const MUTED = "#5A5A5A";
const BORDER = "#E8E4DC";

const sectionPad: React.CSSProperties = {
  padding: "clamp(56px, 8vw, 100px) clamp(20px, 6vw, 80px)",
};
const wrap: React.CSSProperties = { maxWidth: 1120, margin: "0 auto", width: "100%" };
const eyebrow: React.CSSProperties = {
  textTransform: "uppercase",
  letterSpacing: "0.12em",
  fontSize: 12,
  fontWeight: 700,
  color: GREEN,
  marginBottom: 14,
};
const h2: React.CSSProperties = {
  fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
  fontWeight: 800,
  letterSpacing: "-0.02em",
  color: TEXT,
  lineHeight: 1.14,
  margin: "0 0 20px",
};
const p: React.CSSProperties = {
  fontSize: 17,
  color: MUTED,
  lineHeight: 1.75,
  margin: "0 0 18px",
};

const activities = [
  ["🎨", "Arts and Crafts", "Painting, drawing, collage, and creative projects that celebrate individual expression.", "linear-gradient(135deg, #D4844A 0%, #C4733A 100%)"],
  ["🎵", "Music and Movement", "Singing, dancing, rhythm activities, and musical exploration.", "linear-gradient(135deg, #4A7A9B 0%, #3A6A8B 100%)"],
  ["🚌", "Community Access", "Regular outings to restaurants, shops, parks, and community events.", "linear-gradient(135deg, #4A7C59 0%, #2D5A3E 100%)"],
  ["🏠", "Daily Living Skills", "Cooking, budgeting, self-care, and independence skills.", "linear-gradient(135deg, #6B5B95 0%, #574a7d 100%)"],
  ["👥", "Social Connection", "Friendship building, group activities, and peer support.", "linear-gradient(135deg, #C4614A 0%, #a84f3b 100%)"],
  ["🎯", "ISP Goal Activities", "Personalized activities tied to each individual's support plan goals.", "linear-gradient(135deg, #2D5A3E 0%, #1f4a30 100%)"],
];

const schedule = [
  ["8:30 AM", "Arrival and morning check-in"],
  ["9:00 AM", "Morning group activity"],
  ["10:30 AM", "Skill-building sessions"],
  ["12:00 PM", "Lunch together"],
  ["1:00 PM", "Community outing or afternoon activity"],
  ["3:00 PM", "Wind-down and reflection"],
  ["3:30 PM", "Departure"],
];

const steps = [
  ["01", "Reach out to us", "Call or fill out our contact form. We will answer your questions and schedule a tour at no obligation."],
  ["02", "Come for a visit", "See the program in person. Meet our staff. Let your loved one experience what a day at Dolly's actually feels like."],
  ["03", "Complete enrollment", "Work with your support coordinator to finalize funding and complete our simple intake process. We will help every step of the way."],
];

export default function ProgramPage() {
  return (
    <main style={{ background: "#FFFFFF" }}>
      {/* HERO */}
      <section
        style={{
          background: DEEP,
          height: 400,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "0 24px",
        }}
      >
        <h1 style={{ fontSize: "clamp(2.4rem, 6vw, 48px)", fontWeight: 800, color: "white", letterSpacing: "-1.5px", margin: 0 }}>
          Dolly&apos;s Day Program
        </h1>
        <div style={{ fontSize: 14, color: "rgba(255,255,255,0.8)", marginTop: 8 }}>
          Winder, Georgia · DBHDD Region 2
        </div>
      </section>

      {/* QUICK FACTS STRIP */}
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
            ["👥", "Adults 18+", "Intellectual & developmental disabilities"],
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

      {/* SECTION 1 — Welcome */}
      <section style={{ background: "#FFFFFF", ...sectionPad }}>
        <div style={{ ...wrap, maxWidth: 720, position: "relative", textAlign: "center" }}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 24 }}>
            <InfinityMark size={116} />
          </div>
          <div style={eyebrow}>Welcome</div>
          <p style={p}>
            Welcome to Dolly&apos;s Day Program. We are a DBHDD-certified Adult Day
            Support program in Winder, Georgia serving adults with intellectual and
            developmental disabilities.
          </p>
          <p style={p}>
            If you are someone with a disability, this is a place where you can make
            friends, learn new things, go places in the community, and be yourself. If
            you are a family member, this is a place where you can feel confident your
            loved one is supported, respected, and having a good day.
          </p>
        </div>
      </section>

      {/* SECTION 2 — Activities gallery */}
      <section id="activities" style={{ background: CREAM, ...sectionPad }}>
        <div style={wrap}>
          <div style={{ marginBottom: 44 }}>
            <div style={eyebrow}>What We Do Every Day</div>
            <h2 style={{ ...h2, margin: 0 }}>Activities that celebrate every person</h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 20,
            }}
          >
            {activities.map((a) => (
              <div
                key={a[1]}
                style={{
                  background: a[3],
                  borderRadius: 20,
                  padding: 28,
                  height: 220,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                  color: "white",
                }}
              >
                <div style={{ fontSize: 40, marginBottom: "auto" }}>{a[0]}</div>
                <h3 style={{ fontSize: 22, fontWeight: 800, margin: "0 0 8px" }}>{a[1]}</h3>
                <p style={{ fontSize: 14, color: "rgba(255,255,255,0.9)", lineHeight: 1.55, margin: 0 }}>
                  {a[2]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 — A day in our program */}
      <section style={{ background: "#FFFFFF", ...sectionPad }}>
        <div style={{ ...wrap, maxWidth: 760 }}>
          <div style={{ marginBottom: 12 }}>
            <div style={eyebrow}>A Day in Our Program</div>
            <h2 style={h2}>Every day has a gentle, purposeful rhythm.</h2>
          </div>
          <div
            style={{
              position: "relative",
              borderLeft: `3px solid ${GREEN}`,
              marginLeft: 8,
              paddingLeft: 28,
              marginTop: 16,
            }}
          >
            {schedule.map(([time, act]) => (
              <div key={time} style={{ position: "relative", paddingBottom: 26 }}>
                <span
                  style={{
                    position: "absolute",
                    left: -39,
                    top: 2,
                    width: 16,
                    height: 16,
                    borderRadius: "50%",
                    background: GREEN,
                    border: "3px solid white",
                    boxShadow: `0 0 0 2px ${GREEN}`,
                  }}
                />
                <div style={{ fontSize: 14, fontWeight: 700, color: GREEN }}>{time}</div>
                <div style={{ fontSize: 17, color: TEXT, marginTop: 2 }}>{act}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — Who we serve */}
      <section style={{ background: CREAM, ...sectionPad }}>
        <div style={{ ...wrap, maxWidth: 780 }}>
          <div style={eyebrow}>Our Community</div>
          <h2 style={h2}>Supporting adults with IDD</h2>
          <p style={p}>
            Dolly&apos;s Day Program serves adults 18 and older with intellectual and
            developmental disabilities including autism spectrum disorder, Down
            syndrome, intellectual disability, cerebral palsy, and other related
            conditions.
          </p>
          <p style={p}>
            We support individuals at all ability levels and work closely with each
            person&apos;s support coordinator and family to ensure our program is the
            right fit.
          </p>
          <div style={{ fontSize: 13, fontWeight: 700, color: TEXT, margin: "26px 0 12px" }}>
            Funding sources we accept:
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {["NOW Waiver", "COMP Waiver", "Private Pay", "(More coming soon)"].map((c) => (
              <span
                key={c}
                style={{
                  background: "#FFFFFF",
                  border: `1px solid ${BORDER}`,
                  borderRadius: 9999,
                  padding: "10px 18px",
                  fontSize: 14,
                  fontWeight: 600,
                  color: TEXT,
                }}
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 — How to join */}
      <section id="join" style={{ background: "#FFFFFF", ...sectionPad }}>
        <div style={wrap}>
          <div style={{ marginBottom: 44 }}>
            <div style={eyebrow}>Getting Started</div>
            <h2 style={{ ...h2, margin: 0 }}>Joining is simpler than you think.</h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 24,
            }}
          >
            {steps.map((s) => (
              <div
                key={s[0]}
                style={{
                  background: "#FFFFFF",
                  border: `1px solid ${BORDER}`,
                  borderRadius: 20,
                  padding: 32,
                }}
              >
                <div style={{ fontSize: 40, fontWeight: 800, color: GREEN, letterSpacing: "-1px", marginBottom: 14 }}>
                  {s[0]}
                </div>
                <h3 style={{ fontSize: 20, fontWeight: 700, color: TEXT, margin: "0 0 10px" }}>{s[1]}</h3>
                <p style={{ fontSize: 15, color: MUTED, lineHeight: 1.6, margin: 0 }}>{s[2]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5b — Location */}
      <section id="location" style={{ background: CREAM, ...sectionPad }}>
        <div style={wrap}>
          <div style={{ marginBottom: 36 }}>
            <div style={eyebrow}>Find Us</div>
            <h2 style={{ ...h2, margin: 0 }}>Located in Winder, Georgia</h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 40,
            }}
          >
            <div>
              <div style={{ fontSize: 17, color: TEXT, lineHeight: 1.7, fontWeight: 600, marginBottom: 18 }}>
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
              <p style={{ ...p, marginBottom: 0 }}>
                We serve individuals from Barrow County and surrounding
                communities. Transportation assistance available.
              </p>
            </div>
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
                minHeight: 300,
                borderRadius: 20,
                border: `1px solid ${BORDER}`,
                background: "linear-gradient(135deg, #EDF2ED 0%, #E3EBF0 100%)",
                color: TEXT,
                textAlign: "center",
                padding: 24,
              }}
            >
              <span style={{ fontSize: 44 }}>📍</span>
              <span style={{ fontSize: 16, fontWeight: 700 }}>
                30 Piedmont Dr, Winder, GA 30680
              </span>
              <span style={{ fontSize: 14, fontWeight: 700, color: GREEN, borderBottom: `2px solid ${GREEN}` }}>
                Get Directions →
              </span>
            </a>
          </div>
          <div style={{ marginTop: 52 }}>
            <SymbolRibbon />
          </div>
        </div>
      </section>

      {/* SECTION 6 — Contact */}
      <section id="contact" style={{ background: "#FFFFFF", ...sectionPad }}>
        <div style={wrap}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <div style={eyebrow}>Get in Touch</div>
            <h2 style={{ ...h2, margin: "0 0 12px" }}>Let&apos;s talk about your next step</h2>
            <p style={{ fontSize: 16, color: MUTED, maxWidth: 560, margin: "0 auto", lineHeight: 1.6 }}>
              Tell us a little about what you are looking for and we will help you from
              there.
            </p>
          </div>
          <ProgramContactForm />
        </div>
      </section>
    </main>
  );
}
