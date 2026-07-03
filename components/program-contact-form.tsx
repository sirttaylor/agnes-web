"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { theme } from "@/lib/theme";

const field: React.CSSProperties = {
  width: "100%",
  border: `1px solid ${theme.border}`,
  borderRadius: 12,
  padding: "13px 15px",
  fontSize: 15,
  outline: "none",
  background: theme.white,
  color: theme.dark,
  fontFamily: "inherit",
};
const label: React.CSSProperties = {
  display: "block",
  fontSize: 13,
  fontWeight: 600,
  color: theme.muted,
  marginBottom: 6,
};

export function ProgramContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [intent, setIntent] = useState("Schedule a visit");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  // Pre-select "Schedule a visit" when arriving via a ?interest=visit link.
  // Checks both the query string and the hash (links use /program#contact?interest=visit).
  useEffect(() => {
    const raw = window.location.search + window.location.hash;
    if (/interest=visit/.test(raw)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIntent("Schedule a visit");
    }
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;
    setError("");
    if (!name.trim() || !email.trim()) {
      setError("Please share your name and email.");
      return;
    }
    setSaving(true);
    try {
      const { error: insertError } = await supabase.from("website_leads").insert({
        full_name: name.trim(),
        email: email.trim(),
        phone: phone.trim() || null,
        interested_in: [intent],
        notes: message.trim() || null,
        source: "program_page",
      });
      if (insertError) {
        setError("Something went wrong. Please try again.");
        setSaving(false);
        return;
      }
      setDone(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (done) {
    return (
      <div
        style={{
          background: theme.white,
          border: `1px solid ${theme.border}`,
          borderRadius: 20,
          padding: "48px 32px",
          textAlign: "center",
          maxWidth: 560,
          margin: "0 auto",
        }}
      >
        <div style={{ fontSize: 44, marginBottom: 16 }}>🌿</div>
        <h3 style={{ fontSize: 24, fontWeight: 700, color: theme.dark, margin: "0 0 12px" }}>
          Thank you for reaching out.
        </h3>
        <p style={{ fontSize: 16, color: theme.muted, lineHeight: 1.6, margin: 0 }}>
          Someone from Dolly&apos;s Day Program will be in touch soon to help with
          your next step.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      style={{
        background: theme.white,
        border: `1px solid ${theme.border}`,
        borderRadius: 20,
        padding: "clamp(24px, 5vw, 36px)",
        maxWidth: 560,
        margin: "0 auto",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: 16,
        }}
      >
        <div>
          <label style={label}>Full name *</label>
          <input style={field} value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <label style={label}>Email *</label>
          <input type="email" style={field} value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div>
          <label style={label}>Phone (optional)</label>
          <input style={field} value={phone} onChange={(e) => setPhone(e.target.value)} />
        </div>
        <div>
          <label style={label}>I would like to</label>
          <select style={{ ...field, appearance: "auto" }} value={intent} onChange={(e) => setIntent(e.target.value)}>
            <option>Schedule a visit</option>
            <option>Ask a question</option>
            <option>Start enrollment</option>
            <option>Learn about funding</option>
          </select>
        </div>
      </div>
      <div style={{ marginTop: 16 }}>
        <label style={label}>Message</label>
        <textarea
          rows={4}
          style={{ ...field, resize: "vertical" }}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="How can we help?"
        />
      </div>
      {error && <p style={{ color: "#b4471f", fontSize: 14, margin: "16px 0 0" }}>{error}</p>}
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
        {saving ? "Sending..." : "Send"}
      </button>
    </form>
  );
}
