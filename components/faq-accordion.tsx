"use client";

import { useState } from "react";
import { theme } from "@/lib/theme";

interface QA {
  question: string;
  answer: string;
}

export function FaqAccordion({ items }: { items: QA[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={item.question}
            style={{
              background: theme.white,
              border: `1px solid ${theme.border}`,
              borderRadius: 14,
              overflow: "hidden",
            }}
          >
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              style={{
                width: "100%",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 16,
                padding: "20px 24px",
                background: "none",
                border: "none",
                cursor: "pointer",
                textAlign: "left",
                fontFamily: "inherit",
              }}
            >
              <span
                style={{
                  fontSize: 17,
                  fontWeight: 700,
                  color: theme.dark,
                }}
              >
                {item.question}
              </span>
              <span
                style={{
                  flexShrink: 0,
                  fontSize: 20,
                  color: theme.green,
                  transform: isOpen ? "rotate(45deg)" : "none",
                  transition: "transform 0.15s",
                }}
              >
                +
              </span>
            </button>
            {isOpen && (
              <div
                style={{
                  padding: "0 24px 22px",
                  fontSize: 16,
                  color: theme.muted,
                  lineHeight: 1.65,
                }}
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
