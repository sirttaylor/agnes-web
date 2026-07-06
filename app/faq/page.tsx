import type { Metadata } from "next";
import { IDD_KNOWLEDGE_BASE } from "@/lib/idd-knowledge-base";
import { theme, wrap, sectionPad, eyebrow } from "@/lib/theme";
import { FaqAccordion } from "@/components/faq-accordion";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | Dolly's Day Program",
  description:
    "Answers about Dolly's Day Program in Winder, Georgia — who we serve, funding, visits — plus DBHDD services and Georgia NOW and COMP waivers in plain language.",
};

const programFaqs = [
  {
    question: "Where is Dolly's Day Program located?",
    answer:
      "We are at 30 Piedmont Drive, Winder, GA 30680 — part of DBHDD Region 2, serving Barrow County and surrounding communities. Transportation assistance is available.",
  },
  {
    question: "Who does Dolly's Day Program serve?",
    answer:
      "We serve adults 18 and older with intellectual and developmental disabilities, including autism, Down syndrome, intellectual disability, cerebral palsy, and related conditions. We support individuals at all ability levels and work closely with each person's support coordinator and family.",
  },
  {
    question: "What funding do you accept?",
    answer:
      "We accept the NOW waiver, the COMP waiver, and private pay. If your family member is on the planning list waiting for a waiver, you may be eligible for state-funded services in the meantime — reach out and we will help you understand your options and connect you with your DBHDD Regional Field Office. State-funded services are transitional and access is not guaranteed, so it is best to start the conversation early.",
  },
  {
    question: "How do I schedule a visit?",
    answer:
      "Fill out the contact form on our Day Program page and let us know you'd like to visit, or ask Agnes to help. There is no obligation — come see the program, meet our staff, and let your loved one experience a day at Dolly's.",
  },
  {
    question: "What does a typical day look like?",
    answer:
      "A gentle, purposeful rhythm: arrival and check-in, group activities, skill-building, lunch together, a community outing or afternoon activity, and a wind-down before departure. See the full schedule on our Day Program page.",
  },
];

export default function FaqPage() {
  return (
    <main>
      <section style={{ background: theme.cream, ...sectionPad }}>
        <div style={{ ...wrap, maxWidth: 780 }}>
          <div style={eyebrow}>Questions & answers</div>
          <h1
            style={{
              fontSize: "clamp(2.2rem, 5vw, 3.4rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: theme.dark,
              margin: "0 0 16px",
            }}
          >
            Frequently asked questions
          </h1>
          <p
            style={{
              fontSize: "clamp(1.05rem, 2.3vw, 1.35rem)",
              color: theme.muted,
              lineHeight: 1.55,
              margin: 0,
            }}
          >
            About Dolly&apos;s Day Program, DBHDD services, and Georgia waivers —
            in plain language. Have a question that isn&apos;t here? Ask Agnes anytime.
          </p>
        </div>
      </section>

      <section style={{ background: theme.white, ...sectionPad }}>
        <div style={{ ...wrap, maxWidth: 820 }}>
          <h2 style={h2Style}>About Dolly&apos;s Day Program</h2>
          <FaqAccordion items={programFaqs} />

          <h2 style={{ ...h2Style, marginTop: 56 }}>
            DBHDD services & Georgia waivers
          </h2>
          <FaqAccordion items={IDD_KNOWLEDGE_BASE.transition.common_questions} />
        </div>
      </section>
    </main>
  );
}

const h2Style: React.CSSProperties = {
  fontSize: "clamp(1.5rem, 3.4vw, 2.1rem)",
  fontWeight: 800,
  letterSpacing: "-0.02em",
  color: theme.dark,
  margin: "0 0 24px",
};
