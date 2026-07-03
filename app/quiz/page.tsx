"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { GEORGIA_COUNTIES } from "@/lib/georgia-counties";
import { theme } from "@/lib/theme";

interface Question {
  key: string;
  question: string;
  options?: string[];
  county?: boolean;
}

const QUESTIONS: Question[] = [
  {
    key: "relationship",
    question: "What is your relationship to the individual?",
    options: [
      "Parent / Guardian",
      "Sibling",
      "Support Coordinator",
      "Self (I have a disability)",
      "Other family member",
    ],
  },
  {
    key: "age",
    question: "How old is your loved one?",
    options: [
      "14 to 17 (still in school)",
      "18 to 21 (transition age)",
      "22 to 30",
      "31 to 50",
      "Over 50",
    ],
  },
  {
    key: "diagnosis",
    question: "What is the primary diagnosis?",
    options: [
      "Autism Spectrum Disorder",
      "Intellectual Disability",
      "Down Syndrome",
      "Cerebral Palsy",
      "Prader-Willi Syndrome",
      "Angelman Syndrome",
      "Multiple diagnoses",
      "Not yet diagnosed",
      "Other",
    ],
  },
  {
    key: "county",
    question: "Where do you live?",
    county: true,
  },
  {
    key: "situation",
    question: "What is your current situation?",
    options: [
      "Still in high school",
      "Just graduated (within 1 year)",
      "Been out of school for a while",
      "Already receiving some services",
      "Not sure where to start",
    ],
  },
  {
    key: "waiver",
    question: "What waiver services do you currently have?",
    options: [
      "No waiver services yet",
      "On the NOW waitlist",
      "Have NOW waiver",
      "On the COMP waitlist",
      "Have COMP waiver",
      "Not sure",
    ],
  },
  {
    key: "priority",
    question: "What is most important to you right now?",
    options: [
      "Finding a day program",
      "Understanding what services exist",
      "Applying for waiver services",
      "Getting help navigating the system",
      "Finding respite for our family",
      "All of the above",
    ],
  },
  {
    key: "coordinator",
    question: "Does your loved one currently have a support coordinator?",
    options: ["Yes", "No", "Not sure what that is"],
  },
  {
    key: "challenge",
    question: "What is the biggest challenge your family faces right now?",
    options: [
      "Not knowing where to start",
      "Long waitlists",
      "Transportation",
      "Cost and funding",
      "Finding the right fit",
      "Caregiver burnout",
      "Multiple challenges",
    ],
  },
  {
    key: "timeline",
    question: "How soon are you looking for services?",
    options: [
      "Urgently within 1 to 3 months",
      "Within 6 months",
      "Within the next year",
      "Just researching for now",
    ],
  },
];

type Phase = "quiz" | "loading" | "results";

export default function QuizPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [phase, setPhase] = useState<Phase>("quiz");
  const [guidance, setGuidance] = useState("");

  // lead form
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [formError, setFormError] = useState("");

  const q = QUESTIONS[step];
  const current = answers[q.key];
  const total = QUESTIONS.length;

  const setAnswer = (val: string) =>
    setAnswers((a) => ({ ...a, [q.key]: val }));

  const next = async () => {
    if (step < total - 1) {
      setStep(step + 1);
      return;
    }
    // last question -> generate results
    setPhase("loading");
    try {
      const res = await fetch("/api/quiz-results", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers }),
      });
      const data = await res.json();
      setGuidance(
        data.guidance ||
          "We had trouble generating your personalized guidance right now, but our team can still help. Please share your details below and we will reach out."
      );
    } catch {
      setGuidance(
        "We had trouble generating your personalized guidance right now, but our team can still help. Please share your details below and we will reach out."
      );
    } finally {
      setPhase("results");
    }
  };

  const back = () => step > 0 && setStep(step - 1);

  const submitLead = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;
    setFormError("");
    if (!name.trim() || !email.trim()) {
      setFormError("Please share your name and email.");
      return;
    }
    setSaving(true);
    try {
      const { error } = await supabase.from("website_leads").insert({
        full_name: name.trim(),
        email: email.trim(),
        phone: phone.trim() || null,
        county: answers.county || null,
        individual_age: answers.age || null,
        current_situation: answers.situation || null,
        waiver_status: answers.waiver || null,
        notes: JSON.stringify(answers),
        source: "eligibility_quiz",
      });
      if (error) {
        setFormError("Something went wrong. Please try again.");
        setSaving(false);
        return;
      }
      setSaved(true);
    } catch {
      setFormError("Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main
      style={{
        background: theme.cream,
        minHeight: "calc(100vh - 66px)",
        padding: "clamp(28px, 6vw, 64px) clamp(16px, 5vw, 40px)",
      }}
    >
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        {/* Wordmark */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            justifyContent: "center",
            marginBottom: 28,
          }}
        >
          <span style={{ fontSize: 22 }}>🌿</span>
          <span
            style={{
              fontStyle: "italic",
              fontWeight: 800,
              fontSize: 22,
              color: theme.green,
            }}
          >
            Agnes
          </span>
        </div>

        {phase === "quiz" && (
          <>
            {/* Progress */}
            <div style={{ marginBottom: 28 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 13,
                  fontWeight: 600,
                  color: theme.muted,
                  marginBottom: 8,
                }}
              >
                <span>
                  Question {step + 1} of {total}
                </span>
                <span>{Math.round(((step + 1) / total) * 100)}%</span>
              </div>
              <div
                style={{
                  height: 8,
                  background: theme.border,
                  borderRadius: 999,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${((step + 1) / total) * 100}%`,
                    background: theme.green,
                    borderRadius: 999,
                    transition: "width 0.25s ease",
                  }}
                />
              </div>
            </div>

            {/* Question card */}
            <div
              style={{
                background: theme.white,
                border: `1px solid ${theme.border}`,
                borderRadius: 20,
                padding: "clamp(24px, 5vw, 40px)",
              }}
            >
              <h1
                style={{
                  fontSize: "clamp(1.4rem, 3.2vw, 1.9rem)",
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                  color: theme.dark,
                  margin: "0 0 24px",
                  lineHeight: 1.25,
                }}
              >
                {q.question}
              </h1>

              {q.county ? (
                <select
                  value={current || ""}
                  onChange={(e) => setAnswer(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "14px 16px",
                    fontSize: 16,
                    borderRadius: 12,
                    border: `1px solid ${theme.border}`,
                    background: theme.white,
                    color: theme.dark,
                    fontFamily: "inherit",
                  }}
                >
                  <option value="">Select your county...</option>
                  {GEORGIA_COUNTIES.map((c) => (
                    <option key={c} value={c}>
                      {c} County
                    </option>
                  ))}
                </select>
              ) : (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                  }}
                >
                  {q.options!.map((opt) => {
                    const selected = current === opt;
                    return (
                      <button
                        key={opt}
                        onClick={() => setAnswer(opt)}
                        style={{
                          textAlign: "left",
                          padding: "16px 18px",
                          borderRadius: 14,
                          border: `2px solid ${
                            selected ? theme.green : theme.border
                          }`,
                          background: selected ? theme.softGreen : theme.white,
                          color: theme.dark,
                          fontSize: 16,
                          fontWeight: selected ? 700 : 500,
                          cursor: "pointer",
                          fontFamily: "inherit",
                          transition: "border-color 0.12s, background 0.12s",
                        }}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Nav buttons */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginTop: 28,
                  gap: 12,
                }}
              >
                <button
                  onClick={back}
                  disabled={step === 0}
                  style={{
                    padding: "13px 24px",
                    borderRadius: 12,
                    border: `1px solid ${theme.border}`,
                    background: theme.white,
                    color: step === 0 ? "#B8B8B8" : theme.dark,
                    fontSize: 15,
                    fontWeight: 600,
                    cursor: step === 0 ? "not-allowed" : "pointer",
                    fontFamily: "inherit",
                  }}
                >
                  Back
                </button>
                <button
                  onClick={next}
                  disabled={!current}
                  style={{
                    padding: "13px 28px",
                    borderRadius: 12,
                    border: "none",
                    background: current ? theme.green : theme.border,
                    color: "white",
                    fontSize: 15,
                    fontWeight: 700,
                    cursor: current ? "pointer" : "not-allowed",
                    fontFamily: "inherit",
                  }}
                >
                  {step === total - 1 ? "See My Results" : "Next"}
                </button>
              </div>
            </div>
          </>
        )}

        {phase === "loading" && (
          <div
            style={{
              background: theme.white,
              border: `1px solid ${theme.border}`,
              borderRadius: 20,
              padding: "64px 32px",
              textAlign: "center",
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: "50%",
                border: `4px solid ${theme.border}`,
                borderTopColor: theme.green,
                margin: "0 auto 24px",
                animation: "spin 0.9s linear infinite",
              }}
            />
            <h2
              style={{
                fontSize: 22,
                fontWeight: 700,
                color: theme.dark,
                margin: "0 0 8px",
              }}
            >
              Agnes is reviewing your answers...
            </h2>
            <p style={{ fontSize: 15, color: theme.muted, margin: 0 }}>
              Preparing personalized guidance for your family.
            </p>
          </div>
        )}

        {phase === "results" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <div
              style={{
                background: theme.white,
                border: `1px solid ${theme.border}`,
                borderRadius: 20,
                padding: "clamp(24px, 5vw, 40px)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 20,
                }}
              >
                <span style={{ fontSize: 26 }}>🌿</span>
                <h1
                  style={{
                    fontSize: "clamp(1.4rem, 3vw, 1.9rem)",
                    fontWeight: 800,
                    letterSpacing: "-0.02em",
                    color: theme.dark,
                    margin: 0,
                  }}
                >
                  Your personalized guidance
                </h1>
              </div>
              <div
                style={{
                  fontSize: 16,
                  color: theme.dark,
                  lineHeight: 1.7,
                  whiteSpace: "pre-wrap",
                }}
              >
                {guidance}
              </div>
            </div>

            <p
              style={{
                fontSize: 14,
                color: theme.muted,
                lineHeight: 1.6,
                textAlign: "center",
                margin: 0,
              }}
            >
              Agnes prepared this guidance based on your answers. Every
              family&apos;s situation is different. Contact us for a personalized
              conversation.
            </p>

            {saved ? (
              <div
                style={{
                  background: theme.softGreen,
                  border: `1px solid ${theme.border}`,
                  borderRadius: 20,
                  padding: "40px 28px",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: 40, marginBottom: 14 }}>📬</div>
                <h3
                  style={{
                    fontSize: 22,
                    fontWeight: 700,
                    color: theme.dark,
                    margin: "0 0 10px",
                  }}
                >
                  Check your email.
                </h3>
                <p
                  style={{
                    fontSize: 16,
                    color: theme.muted,
                    margin: "0 0 20px",
                  }}
                >
                  We will also reach out within one business day.
                </p>
                <Link
                  href="/"
                  style={{
                    fontSize: 15,
                    fontWeight: 700,
                    color: theme.green,
                  }}
                >
                  Back to home →
                </Link>
              </div>
            ) : (
              <form
                onSubmit={submitLead}
                style={{
                  background: theme.white,
                  border: `1px solid ${theme.border}`,
                  borderRadius: 20,
                  padding: "clamp(24px, 5vw, 36px)",
                }}
              >
                <h3
                  style={{
                    fontSize: 20,
                    fontWeight: 700,
                    color: theme.dark,
                    margin: "0 0 8px",
                  }}
                >
                  Get this guidance sent to your email
                </h3>
                <p
                  style={{
                    fontSize: 15,
                    color: theme.muted,
                    margin: "0 0 22px",
                  }}
                >
                  Plus a free transition checklist.
                </p>
                <div
                  style={{ display: "flex", flexDirection: "column", gap: 14 }}
                >
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    style={fieldStyle}
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    style={fieldStyle}
                  />
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone number (optional)"
                    style={fieldStyle}
                  />
                </div>
                {formError && (
                  <p
                    style={{
                      color: "#b4471f",
                      fontSize: 14,
                      margin: "14px 0 0",
                    }}
                  >
                    {formError}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={saving}
                  style={{
                    marginTop: 22,
                    width: "100%",
                    background: saving ? "#8fa898" : theme.green,
                    color: "white",
                    border: "none",
                    borderRadius: 14,
                    padding: "15px 24px",
                    fontSize: 16,
                    fontWeight: 700,
                    cursor: saving ? "not-allowed" : "pointer",
                    fontFamily: "inherit",
                  }}
                >
                  {saving ? "Sending..." : "Send My Results"}
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </main>
  );
}

const fieldStyle: React.CSSProperties = {
  width: "100%",
  border: "1px solid #E8E4DC",
  borderRadius: 12,
  padding: "13px 15px",
  fontSize: 15,
  outline: "none",
  background: "#FFFFFF",
  color: "#1A1A1A",
  fontFamily: "inherit",
};
