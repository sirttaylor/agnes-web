"use client";

import { useState } from "react";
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

export function DemoForm() {
  const [f, setF] = useState({
    program: "",
    name: "",
    email: "",
    phone: "",
    individuals: "",
    system: "Therap",
    bestTime: "",
  });
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const set = (k: string, v: string) => setF((p) => ({ ...p, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;
    setError("");
    if (!f.program.trim() || !f.name.trim() || !f.email.trim()) {
      setError("Please fill in program name, your name, and email.");
      return;
    }
    setSaving(true);
    try {
      const { error: insertError } = await supabase
        .from("website_leads")
        .insert({
          full_name: f.name.trim(),
          email: f.email.trim(),
          phone: f.phone.trim() || null,
          notes: JSON.stringify(f),
          source: "demo_request",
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
          borderRadius: 20,
          padding: "48px 32px",
          textAlign: "center",
          maxWidth: 560,
          margin: "0 auto",
        }}
      >
        <div style={{ fontSize: 44, marginBottom: 16 }}>✅</div>
        <h3 style={{ fontSize: 24, fontWeight: 700, color: theme.dark, margin: "0 0 12px" }}>
          Demo request received.
        </h3>
        <p style={{ fontSize: 16, color: theme.muted, lineHeight: 1.6, margin: 0 }}>
          We will reach out within one business day to schedule your
          personalized demo.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      style={{
        background: theme.white,
        borderRadius: 20,
        padding: "clamp(24px, 5vw, 36px)",
        maxWidth: 620,
        margin: "0 auto",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 18,
        }}
      >
        <div>
          <label style={label}>Program name *</label>
          <input style={field} value={f.program} onChange={(e) => set("program", e.target.value)} />
        </div>
        <div>
          <label style={label}>Your name *</label>
          <input style={field} value={f.name} onChange={(e) => set("name", e.target.value)} />
        </div>
        <div>
          <label style={label}>Email *</label>
          <input type="email" style={field} value={f.email} onChange={(e) => set("email", e.target.value)} />
        </div>
        <div>
          <label style={label}>Phone (optional)</label>
          <input style={field} value={f.phone} onChange={(e) => set("phone", e.target.value)} />
        </div>
        <div>
          <label style={label}>Number of individuals served</label>
          <input style={field} value={f.individuals} onChange={(e) => set("individuals", e.target.value)} />
        </div>
        <div>
          <label style={label}>Current documentation system</label>
          <select style={{ ...field, appearance: "auto" }} value={f.system} onChange={(e) => set("system", e.target.value)}>
            <option>Therap</option>
            <option>Paper</option>
            <option>Other</option>
          </select>
        </div>
      </div>
      <div style={{ marginTop: 18 }}>
        <label style={label}>Best time to connect</label>
        <input style={field} value={f.bestTime} onChange={(e) => set("bestTime", e.target.value)} placeholder="e.g. weekday mornings" />
      </div>

      {error && <p style={{ color: "#b4471f", fontSize: 14, margin: "16px 0 0" }}>{error}</p>}

      <button
        type="submit"
        disabled={saving}
        style={{
          marginTop: 24,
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
        {saving ? "Sending..." : "Request My Demo"}
      </button>
    </form>
  );
}
