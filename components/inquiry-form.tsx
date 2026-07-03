"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

const inputStyle: React.CSSProperties = {
  width: "100%",
  border: "1px solid #E8E4DC",
  borderRadius: 12,
  padding: "12px 14px",
  fontSize: 15,
  outline: "none",
  background: "#FFFFFF",
  color: "#1A1A1A",
  fontFamily: "inherit",
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: 13,
  fontWeight: 600,
  color: "#5A5A5A",
  marginBottom: 6,
};

export function InquiryForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [county, setCounty] = useState("");
  const [audience, setAudience] = useState("Family");
  const [situation, setSituation] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setError("");

    if (!fullName.trim() || !email.trim()) {
      setError("Please share your name and email so we can reach you.");
      return;
    }

    setLoading(true);
    try {
      const { error: insertError } = await supabase
        .from("website_leads")
        .insert({
          full_name: fullName.trim(),
          email: email.trim(),
          phone: phone.trim() || null,
          county: county.trim() || null,
          current_situation: situation.trim() || null,
          interested_in: [audience],
          source: "website",
        });

      if (insertError) {
        setError(
          "Something went wrong submitting your inquiry. Please try again."
        );
        setLoading(false);
        return;
      }

      setSubmitted(true);
    } catch {
      setError(
        "Something went wrong submitting your inquiry. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div
        style={{
          background: "#FFFFFF",
          border: "1px solid #E8E4DC",
          borderRadius: 20,
          padding: "48px 32px",
          textAlign: "center",
          maxWidth: 560,
          margin: "0 auto",
        }}
      >
        <div style={{ fontSize: 44, marginBottom: 16 }}>🌿</div>
        <h3
          style={{
            fontSize: 24,
            fontWeight: 700,
            color: "#1A1A1A",
            margin: "0 0 12px",
          }}
        >
          Thank you for reaching out.
        </h3>
        <p
          style={{
            fontSize: 16,
            color: "#5A5A5A",
            lineHeight: 1.6,
            margin: 0,
          }}
        >
          We have received your inquiry and someone from Dolly&apos;s Day
          Program will be in touch soon. No spam, no sales pressure — just help
          when you are ready.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      style={{
        background: "#FFFFFF",
        border: "1px solid #E8E4DC",
        borderRadius: 20,
        padding: "32px",
        maxWidth: 560,
        margin: "0 auto",
        boxShadow: "0 4px 24px rgba(0,0,0,0.04)",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: 18,
        }}
      >
        <div>
          <label style={labelStyle} htmlFor="full_name">
            Full name
          </label>
          <input
            id="full_name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            style={inputStyle}
            placeholder="Your name"
          />
        </div>
        <div>
          <label style={labelStyle} htmlFor="email">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={inputStyle}
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label style={labelStyle} htmlFor="phone">
            Phone (optional)
          </label>
          <input
            id="phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            style={inputStyle}
            placeholder="(555) 555-5555"
          />
        </div>
        <div>
          <label style={labelStyle} htmlFor="county">
            County (optional)
          </label>
          <input
            id="county"
            value={county}
            onChange={(e) => setCounty(e.target.value)}
            style={inputStyle}
            placeholder="e.g. Fulton"
          />
        </div>
      </div>

      <div style={{ marginTop: 18 }}>
        <label style={labelStyle} htmlFor="audience">
          I am a...
        </label>
        <select
          id="audience"
          value={audience}
          onChange={(e) => setAudience(e.target.value)}
          style={{ ...inputStyle, appearance: "auto" }}
        >
          <option value="Family">Family member / caregiver</option>
          <option value="Provider">IDD provider</option>
        </select>
      </div>

      <div style={{ marginTop: 18 }}>
        <label style={labelStyle} htmlFor="situation">
          Tell us about your situation
        </label>
        <textarea
          id="situation"
          value={situation}
          onChange={(e) => setSituation(e.target.value)}
          rows={4}
          style={{ ...inputStyle, resize: "vertical" }}
          placeholder="Where are you in the journey? How can we help?"
        />
      </div>

      {error && (
        <p
          style={{
            color: "#b4471f",
            fontSize: 14,
            marginTop: 16,
            marginBottom: 0,
          }}
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        style={{
          marginTop: 24,
          width: "100%",
          background: loading ? "#8fa898" : "#4A7C59",
          color: "white",
          border: "none",
          borderRadius: 14,
          padding: "15px 24px",
          fontSize: 16,
          fontWeight: 700,
          cursor: loading ? "not-allowed" : "pointer",
          fontFamily: "inherit",
          transition: "background 0.15s",
        }}
      >
        {loading ? "Sending..." : "Send my inquiry"}
      </button>
      <p
        style={{
          textAlign: "center",
          fontSize: 13,
          color: "#5A5A5A",
          marginTop: 14,
          marginBottom: 0,
        }}
      >
        Free. No spam. No sales pressure.
      </p>
    </form>
  );
}
