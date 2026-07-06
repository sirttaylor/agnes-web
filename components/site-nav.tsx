"use client";

import { useState } from "react";
import Link from "next/link";
import { theme } from "@/lib/theme";

interface NavItem {
  label: string;
  href: string;
}

const topLinks: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Day Program", href: "/program" },
  { label: "IDD / DBHDD", href: "/diagnoses" },
  { label: "FAQ", href: "/faq" },
  { label: "Software", href: "/software" },
];

export function SiteNav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeMobile = () => setMobileOpen(false);

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 500,
        background: "rgba(255,255,255,0.92)",
        backdropFilter: "saturate(180%) blur(8px)",
        borderBottom: `1px solid ${theme.border}`,
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "12px clamp(16px, 5vw, 40px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 24,
        }}
      >
        {/* Compact logo mark — banner reads only "Powered by SIS+ Agnes" */}
        <Link
          href="/"
          onClick={closeMobile}
          style={{ display: "flex", alignItems: "center", gap: 8 }}
        >
          <span style={{ fontSize: 22 }}>🌿</span>
          <span
            style={{
              fontSize: 13,
              fontWeight: 700,
              color: theme.muted,
              letterSpacing: "-0.01em",
            }}
          >
            Powered by{" "}
            <span style={{ color: theme.green }}>SIS+ Agnes</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="nav-desktop" style={{ alignItems: "center", gap: 24 }}>
          {topLinks.map((l) => (
            <Link key={l.href} href={l.href} style={navLink}>
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          className="nav-hamburger"
          aria-label="Toggle menu"
          onClick={() => setMobileOpen((v) => !v)}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            flexDirection: "column",
            gap: 5,
            padding: 8,
          }}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{ width: 24, height: 2, background: theme.dark, borderRadius: 2, display: "block" }}
            />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="nav-hamburger"
          style={{
            flexDirection: "column",
            padding: "8px 16px 20px",
            borderTop: `1px solid ${theme.border}`,
            background: theme.white,
            gap: 2,
          }}
        >
          {topLinks.map((l) => (
            <MobileLink key={l.href} href={l.href} onNav={closeMobile}>
              {l.label}
            </MobileLink>
          ))}
        </div>
      )}
    </header>
  );
}

const navLink: React.CSSProperties = {
  fontSize: 15,
  fontWeight: 600,
  color: theme.dark,
};

function MobileLink({
  href,
  children,
  onNav,
}: {
  href: string;
  children: React.ReactNode;
  onNav: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onNav}
      style={{ display: "block", padding: "12px 8px", fontSize: 16, fontWeight: 600, color: theme.dark }}
    >
      {children}
    </Link>
  );
}
