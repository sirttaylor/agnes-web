export const theme = {
  green: "#4A7C59",
  darkGreen: "#2F4A38",
  cream: "#F7F5F0",
  softGreen: "#EDF2ED",
  dark: "#1A1A1A",
  muted: "#5A5A5A",
  border: "#E8E4DC",
  white: "#FFFFFF",
  // SIS+ Agnes software brand
  cagBlack: "#0C0B09",
  cagBeige: "#C4B99A",
  // expanded palette (V3)
  amber: "#D4844A",
  softBlue: "#4A7A9B",
};

export const wrap: React.CSSProperties = {
  maxWidth: 1120,
  margin: "0 auto",
  width: "100%",
};

export const sectionPad: React.CSSProperties = {
  padding: "clamp(56px, 8vw, 104px) clamp(20px, 6vw, 80px)",
};

export const eyebrow: React.CSSProperties = {
  textTransform: "uppercase",
  letterSpacing: "0.12em",
  fontSize: 13,
  fontWeight: 700,
  color: theme.green,
  marginBottom: 16,
};
