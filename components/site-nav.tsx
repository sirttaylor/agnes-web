"use client";

import { useState } from "react";
import Link from "next/link";
import { theme } from "@/lib/theme";

interface NavItem {
  label: string;
  href: string;
}

const familyLinks: NavItem[] = [
  { label: "After Graduation", href: "/transition" },
  { label: "Waiver Guide", href: "/waivers" },
  { label: "Diagnoses", href: "/diagnoses" },
  { label: "Find Resources", href: "/resources" },
  { label: "Take the Quiz", href: "/quiz" },
];

const resourceLinks: NavItem[] = [
  { label: "Blog", href: "/blog" },
  { label: "Transition Checklist", href: "/transition" },
  { label: "County Resources", href: "/resources" },
];

function Dropdown({
  label,
  items,
  open,
  onEnter,
  onLeave,
}: {
  label: string;
  items: NavItem[];
  open: boolean;
  onEnter: () => void;
  onLeave: () => void;
}) {
  return (
    <div
      style={{ position: "relative" }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      <button
        style={{
          background: "none",
          border: "none",
          font: "inherit",
          fontSize: 15,
          fontWeight: 600,
          color: theme.dark,
          cursor: "pointer",
          padding: "8px 4px",
          display: "flex",
          alignItems: "center",
          gap: 4,
        }}
      >
        {label}
        <span style={{ fontSize: 10, opacity: 0.6 }}>▾</span>
      </button>
      {open && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            minWidth: 220,
            background: theme.white,
            border: `1px solid ${theme.border}`,
            borderRadius: 14,
            boxShadow: "0 12px 32px rgba(0,0,0,0.10)",
            padding: 8,
            zIndex: 200,
          }}
        >
          {items.map((it) => (
            <Link
              key={it.label + it.href}
              href={it.href}
              style={{
                display: "block",
                padding: "10px 14px",
                borderRadius: 10,
                fontSize: 14,
                fontWeight: 500,
                color: theme.dark,
              }}
            >
              {it.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export function SiteNav() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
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
        {/* Logo */}
        <Link
          href="/"
          onClick={closeMobile}
          style={{ display: "flex", alignItems: "center", gap: 10 }}
        >
          <span style={{ fontSize: 22 }}>🌿</span>
          <span style={{ lineHeight: 1.1 }}>
            <span
              style={{
                display: "block",
                fontStyle: "italic",
                fontWeight: 800,
                fontSize: 21,
                color: theme.green,
                letterSpacing: "-0.01em",
              }}
            >
              Agnes
            </span>
            <span
              style={{ display: "block", fontSize: 11, color: theme.muted }}
            >
              by Dolly&apos;s Day Program
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav
          className="nav-desktop"
          style={{ alignItems: "center", gap: 22 }}
        >
          <Link
            href="/#program"
            style={{ fontSize: 15, fontWeight: 600, color: theme.dark }}
          >
            Our Program
          </Link>
          <Dropdown
            label="For Families"
            items={familyLinks}
            open={openMenu === "families"}
            onEnter={() => setOpenMenu("families")}
            onLeave={() => setOpenMenu(null)}
          />
          <Dropdown
            label="Resources"
            items={resourceLinks}
            open={openMenu === "resources"}
            onEnter={() => setOpenMenu("resources")}
            onLeave={() => setOpenMenu(null)}
          />
          <Link
            href="/software"
            style={{ fontSize: 15, fontWeight: 600, color: theme.dark }}
          >
            For Providers
          </Link>
          <Link
            href="/#about"
            style={{ fontSize: 15, fontWeight: 600, color: theme.dark }}
          >
            About
          </Link>
          <Link
            href="/#contact"
            style={{ fontSize: 15, fontWeight: 600, color: theme.dark }}
          >
            Contact
          </Link>
          <Link
            href="/quiz"
            style={{
              background: theme.green,
              color: "white",
              padding: "10px 18px",
              borderRadius: 12,
              fontSize: 15,
              fontWeight: 700,
            }}
          >
            Get Free Guide
          </Link>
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
              style={{
                width: 24,
                height: 2,
                background: theme.dark,
                borderRadius: 2,
                display: "block",
              }}
            />
          ))}
        </button>
      </div>

      {/* Mobile slide-down menu */}
      {mobileOpen && (
        <div
          className="nav-hamburger"
          style={{
            flexDirection: "column",
            padding: "8px 16px 20px",
            borderTop: `1px solid ${theme.border}`,
            background: theme.white,
            gap: 4,
          }}
        >
          <MobileLink href="/#program" onNav={closeMobile}>
            Our Program
          </MobileLink>
          <MobileGroup label="For Families" items={familyLinks} onNav={closeMobile} />
          <MobileGroup label="Resources" items={resourceLinks} onNav={closeMobile} />
          <MobileLink href="/software" onNav={closeMobile}>
            For Providers
          </MobileLink>
          <MobileLink href="/#about" onNav={closeMobile}>
            About
          </MobileLink>
          <MobileLink href="/#contact" onNav={closeMobile}>
            Contact
          </MobileLink>
          <Link
            href="/quiz"
            onClick={closeMobile}
            style={{
              marginTop: 8,
              background: theme.green,
              color: "white",
              padding: "12px 18px",
              borderRadius: 12,
              fontSize: 15,
              fontWeight: 700,
              textAlign: "center",
            }}
          >
            Get Free Guide
          </Link>
        </div>
      )}
    </header>
  );
}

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
      style={{
        display: "block",
        padding: "12px 8px",
        fontSize: 16,
        fontWeight: 600,
        color: theme.dark,
      }}
    >
      {children}
    </Link>
  );
}

function MobileGroup({
  label,
  items,
  onNav,
}: {
  label: string;
  items: NavItem[];
  onNav: () => void;
}) {
  return (
    <div style={{ padding: "8px 0", borderBottom: `1px solid ${theme.border}` }}>
      <div
        style={{
          fontSize: 12,
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "0.1em",
          color: theme.muted,
          padding: "4px 8px",
        }}
      >
        {label}
      </div>
      {items.map((it) => (
        <Link
          key={it.label + it.href}
          href={it.href}
          onClick={onNav}
          style={{
            display: "block",
            padding: "10px 16px",
            fontSize: 15,
            fontWeight: 500,
            color: theme.dark,
          }}
        >
          {it.label}
        </Link>
      ))}
    </div>
  );
}
