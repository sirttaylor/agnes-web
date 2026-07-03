"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { theme } from "@/lib/theme";

export function ChecklistDownload() {
  const [email, setEmail] = useState("");
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;
    setError("");
    if (!email.trim()) {
      setError("Please enter your email.");
      return;
    }
    setSaving(true);
    try {
      const { error: insertError } = await supabase
        .from("website_leads")
        .insert({
          full_name: "Checklist download",
          email: email.trim(),
          source: "checklist_download",
        });
      if (insertError) {
        setError("Something went wrong. Please try again.");
        setSaving(false);
        return;
      }
      setDone(true);
      window.open("/api/checklist-pdf", "_blank");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (done) {
    return (
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 40, marginBottom: 12 }}>✅</div>
        <p style={{ fontSize: 17, color: theme.dark, fontWeight: 600, margin: "0 0 8px" }}>
          Your checklist opened in a new tab.
        </p>
        <p style={{ fontSize: 15, color: theme.muted, margin: 0 }}>
          Use Ctrl+P (or Cmd+P) to save it as a PDF. We&apos;ll also keep in
          touch with helpful resources.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      style={{
        display: "flex",
        gap: 12,
        flexWrap: "wrap",
        justifyContent: "center",
        maxWidth: 520,
        margin: "0 auto",
      }}
    >
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email address"
        style={{
          flex: "1 1 240px",
          border: `1px solid ${theme.border}`,
          borderRadius: 12,
          padding: "14px 16px",
          fontSize: 16,
          outline: "none",
          background: theme.white,
          color: theme.dark,
          fontFamily: "inherit",
        }}
      />
      <button
        type="submit"
        disabled={saving}
        style={{
          background: saving ? "#8fa898" : theme.green,
          color: "white",
          border: "none",
          borderRadius: 12,
          padding: "14px 26px",
          fontSize: 16,
          fontWeight: 700,
          cursor: saving ? "not-allowed" : "pointer",
          fontFamily: "inherit",
          flex: "0 0 auto",
        }}
      >
        {saving ? "Preparing..." : "Download Free Checklist"}
      </button>
      {error && (
        <p style={{ width: "100%", textAlign: "center", color: "#b4471f", fontSize: 14, margin: 0 }}>
          {error}
        </p>
      )}
    </form>
  );
}
