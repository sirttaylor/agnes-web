// IDD-themed decorative SVG artwork.
// The rainbow infinity is the recognized neurodiversity symbol; the other
// marks celebrate community, connection, and growth in a warm, inclusive style.

const PALETTE = ["#E4572E", "#D4844A", "#F3A712", "#4A7C59", "#4A7A9B", "#6B5B95"];

export function InfinityMark({ size = 120 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size * 0.6}
      viewBox="0 0 200 120"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="nd-rainbow"
          x1="0"
          y1="0"
          x2="200"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#E4572E" />
          <stop offset="0.25" stopColor="#F3A712" />
          <stop offset="0.5" stopColor="#4A7C59" />
          <stop offset="0.75" stopColor="#4A7A9B" />
          <stop offset="1" stopColor="#6B5B95" />
        </linearGradient>
      </defs>
      <path
        d="M40,60 C40,30 78,30 100,60 C122,90 160,90 160,60 C160,30 122,30 100,60 C78,90 40,90 40,60 Z"
        stroke="url(#nd-rainbow)"
        strokeWidth="16"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export function CommunityMark({ size = 130 }: { size?: number }) {
  return (
    <svg width={size} height={size * 0.68} viewBox="0 0 220 150" aria-hidden="true">
      {PALETTE.slice(0, 5).map((c, i) => {
        const x = 26 + i * 42;
        return (
          <g key={i}>
            <circle cx={x} cy={52} r={15} fill={c} />
            <path
              d={`M${x - 20},134 Q${x - 20},84 ${x},84 Q${x + 20},84 ${x + 20},134 Z`}
              fill={c}
            />
          </g>
        );
      })}
    </svg>
  );
}

export function BloomMark({ size = 120 }: { size?: number }) {
  const petals = 8;
  return (
    <svg width={size} height={size} viewBox="0 0 160 160" aria-hidden="true">
      <g transform="translate(80,80)">
        {Array.from({ length: petals }).map((_, i) => (
          <ellipse
            key={i}
            rx="13"
            ry="42"
            cx="0"
            cy="-36"
            fill={PALETTE[i % PALETTE.length]}
            opacity="0.9"
            transform={`rotate(${i * (360 / petals)})`}
          />
        ))}
        <circle r="16" fill="#F3A712" />
      </g>
    </svg>
  );
}

export function ConnectionMark({ size = 130 }: { size?: number }) {
  const nodes = [
    [110, 75, "#F3A712"],
    [40, 40, "#E4572E"],
    [180, 45, "#4A7A9B"],
    [45, 120, "#4A7C59"],
    [175, 118, "#6B5B95"],
  ] as const;
  return (
    <svg width={size} height={size * 0.75} viewBox="0 0 220 160" aria-hidden="true">
      {nodes.slice(1).map((n, i) => (
        <line
          key={i}
          x1={110}
          y1={75}
          x2={n[0]}
          y2={n[1]}
          stroke="#C9C2B4"
          strokeWidth="3"
        />
      ))}
      {nodes.map((n, i) => (
        <circle key={i} cx={n[0]} cy={n[1]} r={i === 0 ? 20 : 14} fill={n[2]} />
      ))}
    </svg>
  );
}

export function HeartMark({ size = 110 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="heart-warm" x1="0" y1="0" x2="120" y2="120">
          <stop offset="0" stopColor="#E4572E" />
          <stop offset="1" stopColor="#D4844A" />
        </linearGradient>
      </defs>
      <path
        d="M60,102 C20,74 12,50 24,36 C34,24 52,26 60,42 C68,26 86,24 96,36 C108,50 100,74 60,102 Z"
        fill="url(#heart-warm)"
      />
    </svg>
  );
}

// A thin decorative ribbon of IDD symbols for section dividers.
export function SymbolRibbon() {
  const items = ["♾️", "🌱", "🎨", "🤝", "🎵", "⭐", "🫶", "🌈"];
  return (
    <div
      style={{
        display: "flex",
        gap: 28,
        justifyContent: "center",
        flexWrap: "wrap",
        fontSize: 26,
        opacity: 0.9,
      }}
      aria-hidden="true"
    >
      {items.map((s, i) => (
        <span key={i}>{s}</span>
      ))}
    </div>
  );
}
