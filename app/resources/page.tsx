"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { GEORGIA_COUNTIES } from "@/lib/georgia-counties";
import { theme, wrap, sectionPad, eyebrow } from "@/lib/theme";

interface Resource {
  id?: string;
  county: string;
  organization_name: string;
  resource_type: string;
  description?: string | null;
  phone?: string | null;
  website?: string | null;
  address?: string | null;
  serves_counties?: string[] | null;
  active?: boolean;
}

// Fallback statewide resources — used if the county_resources table
// has not been created/seeded yet (see scripts/county_resources_v1.sql).
const STATEWIDE_FALLBACK: Resource[] = [
  {
    county: "Statewide",
    organization_name: "Georgia DBHDD",
    resource_type: "State Agency",
    description:
      "Department of Behavioral Health and Developmental Disabilities. The primary state agency for IDD services in Georgia.",
    phone: "404-657-2252",
    website: "https://dbhdd.georgia.gov",
    serves_counties: ["All Georgia Counties"],
  },
  {
    county: "Statewide",
    organization_name: "The Arc Georgia",
    resource_type: "Advocacy Organization",
    description:
      "Advocacy organization for people with intellectual and developmental disabilities and their families.",
    phone: "770-816-1212",
    website: "https://www.arcga.org",
    serves_counties: ["All Georgia Counties"],
  },
  {
    county: "Statewide",
    organization_name: "Georgia Council on Developmental Disabilities",
    resource_type: "Advocacy Organization",
    description:
      "State council advocating for policies that support people with developmental disabilities.",
    phone: "404-657-2126",
    website: "https://www.gcdd.org",
    serves_counties: ["All Georgia Counties"],
  },
];

const TYPE_ORDER = [
  "Day Program",
  "Support Coordination",
  "Advocacy Organization",
  "State Agency",
  "Transportation",
  "Crisis Services",
];

export default function ResourcesPage() {
  const [county, setCounty] = useState("");
  const [searched, setSearched] = useState("");
  const [countyResults, setCountyResults] = useState<Resource[]>([]);
  const [statewide, setStatewide] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(false);

  const search = async () => {
    if (!county) return;
    setLoading(true);
    setSearched(county);
    try {
      const { data, error } = await supabase
        .from("county_resources")
        .select("*")
        .eq("active", true);

      const rows: Resource[] =
        error || !data ? STATEWIDE_FALLBACK : (data as Resource[]);

      const isStatewide = (r: Resource) =>
        r.county === "Statewide" ||
        (r.serves_counties || []).some((c) =>
          c.toLowerCase().includes("all georgia")
        );

      const servesCounty = (r: Resource) =>
        r.county === county ||
        (r.serves_counties || []).includes(county);

      setStatewide(rows.filter(isStatewide));
      setCountyResults(rows.filter((r) => !isStatewide(r) && servesCounty(r)));
    } catch {
      setStatewide(STATEWIDE_FALLBACK);
      setCountyResults([]);
    } finally {
      setLoading(false);
    }
  };

  const grouped = (list: Resource[]) => {
    const map = new Map<string, Resource[]>();
    for (const r of list) {
      const arr = map.get(r.resource_type) || [];
      arr.push(r);
      map.set(r.resource_type, arr);
    }
    return [...map.entries()].sort((a, b) => {
      const ai = TYPE_ORDER.indexOf(a[0]);
      const bi = TYPE_ORDER.indexOf(b[0]);
      return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
    });
  };

  return (
    <main>
      {/* HERO */}
      <section style={{ background: theme.cream, ...sectionPad }}>
        <div style={{ ...wrap, maxWidth: 780 }}>
          <div style={eyebrow}>Resource finder</div>
          <h1
            style={{
              fontSize: "clamp(2.2rem, 5vw, 3.4rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: theme.dark,
              margin: "0 0 16px",
            }}
          >
            Georgia IDD Resource Finder
          </h1>
          <p
            style={{
              fontSize: "clamp(1.1rem, 2.3vw, 1.4rem)",
              color: theme.muted,
              lineHeight: 1.55,
              margin: "0 0 32px",
            }}
          >
            Find support coordination agencies, day programs, and services in
            your county.
          </p>

          {/* Search */}
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <select
              value={county}
              onChange={(e) => setCounty(e.target.value)}
              style={{
                flex: "1 1 240px",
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
            <button
              onClick={search}
              disabled={!county || loading}
              style={{
                background: !county ? theme.border : theme.green,
                color: "white",
                border: "none",
                borderRadius: 12,
                padding: "14px 28px",
                fontSize: 16,
                fontWeight: 700,
                cursor: !county || loading ? "not-allowed" : "pointer",
                fontFamily: "inherit",
              }}
            >
              {loading ? "Searching..." : "Find Resources"}
            </button>
          </div>
        </div>
      </section>

      {/* RESULTS */}
      {searched && !loading && (
        <section style={{ background: theme.white, ...sectionPad }}>
          <div style={{ ...wrap, maxWidth: 900 }}>
            {countyResults.length > 0 ? (
              <>
                <h2 style={h2Style}>Resources for {searched} County</h2>
                {grouped(countyResults).map(([type, list]) => (
                  <ResourceGroup key={type} type={type} list={list} />
                ))}
              </>
            ) : (
              <div
                style={{
                  background: theme.softGreen,
                  border: `1px solid ${theme.border}`,
                  borderRadius: 16,
                  padding: 28,
                  marginBottom: 40,
                }}
              >
                <p
                  style={{
                    fontSize: 17,
                    color: theme.dark,
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  We don&apos;t have specific listings for{" "}
                  <strong>{searched} County</strong> yet. These statewide
                  resources can help you find local services:
                </p>
              </div>
            )}

            {/* Statewide always at bottom */}
            <h2 style={{ ...h2Style, marginTop: countyResults.length ? 48 : 0 }}>
              Statewide resources
            </h2>
            {grouped(statewide).map(([type, list]) => (
              <ResourceGroup key={type} type={type} list={list} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

function ResourceGroup({ type, list }: { type: string; list: Resource[] }) {
  return (
    <div style={{ marginBottom: 36 }}>
      <h3
        style={{
          fontSize: 15,
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "0.08em",
          color: theme.muted,
          margin: "0 0 16px",
        }}
      >
        {type}
      </h3>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: 16,
        }}
      >
        {list.map((r) => (
          <div
            key={(r.id || r.organization_name) + type}
            style={{
              background: theme.white,
              border: `1px solid ${theme.border}`,
              borderRadius: 16,
              padding: 24,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: 12,
                alignItems: "flex-start",
                marginBottom: 12,
              }}
            >
              <h4
                style={{
                  fontSize: 19,
                  fontWeight: 800,
                  color: theme.dark,
                  margin: 0,
                }}
              >
                {r.organization_name}
              </h4>
            </div>
            <span
              style={{
                display: "inline-block",
                background: theme.softGreen,
                color: theme.green,
                fontSize: 12,
                fontWeight: 700,
                padding: "4px 12px",
                borderRadius: 999,
                marginBottom: 14,
              }}
            >
              {r.resource_type}
            </span>
            {r.description && (
              <p
                style={{
                  fontSize: 15,
                  color: theme.muted,
                  lineHeight: 1.6,
                  margin: "0 0 14px",
                }}
              >
                {r.description}
              </p>
            )}
            {r.phone && (
              <div
                style={{
                  fontSize: 15,
                  color: theme.dark,
                  marginBottom: 6,
                  display: "flex",
                  gap: 8,
                }}
              >
                <span>📞</span>
                <a href={`tel:${r.phone}`}>{r.phone}</a>
              </div>
            )}
            {r.website && (
              <div style={{ fontSize: 15, display: "flex", gap: 8 }}>
                <span>🔗</span>
                <a
                  href={r.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: theme.green, fontWeight: 600 }}
                >
                  Visit website
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

const h2Style: React.CSSProperties = {
  fontSize: "clamp(1.5rem, 3.4vw, 2.1rem)",
  fontWeight: 800,
  letterSpacing: "-0.02em",
  color: theme.dark,
  margin: "0 0 28px",
};
