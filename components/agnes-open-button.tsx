"use client";

export function AgnesOpenButton({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: React.CSSProperties;
}) {
  return (
    <button
      onClick={() => window.dispatchEvent(new Event("agnes:open"))}
      style={{
        cursor: "pointer",
        border: "none",
        font: "inherit",
        ...style,
      }}
    >
      {children}
    </button>
  );
}
