// Small diagrams drawn for the project list, not app screenshots.
export function ProjectArt({ kind }: { kind: "assistant" | "location" }) {
  return (
    <svg
      className="illustration"
      aria-hidden="true"
      viewBox="0 0 160 104"
      fill="none"
    >
      {kind === "assistant" ? (
        <>
          <rect width="160" height="104" fill="#10283b" />
          {Array.from({ length: 30 }, (_, i) => i + 1).map((n) => (
            <path
              key={n}
              d={`M-8 ${33 + n * 1.5} C45 ${100 - n * 2} 50 ${-50 + n * 4} 87 ${30 + n * 1.5} S125 ${96 - n * 2} 172 ${44 + n * 0.5}`}
              stroke={n < 14 ? "#90f7e1" : "#7db9ff"}
              strokeOpacity=".78"
              strokeWidth=".85"
            />
          ))}
        </>
      ) : (
        <>
          <rect width="160" height="104" fill="#192b48" />
          <g stroke="#587093" opacity=".65">
            <path d="M-5 71 160 5M-5 50 161 -16M0 97 162 32M37 108 168 56M0 3 56 115M33 -3 89 109M60 -10 120 110M94 -10 150 102M125 -10 174 88M2 6l52 6 43 95" />
            <path d="M-4 12Q41 85 168 82" strokeWidth="6" />
          </g>
          <path
            d="M24 86 58 72 47 50 101 29 110 47"
            stroke="#9eeedd"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="86" r="4" fill="#9eeedd" />
          <circle cx="110" cy="47" r="20" fill="#73fce5" opacity=".16" />
          <circle
            cx="110"
            cy="47"
            r="6"
            fill="#a0ffea"
            stroke="#192b48"
            strokeWidth="2"
          />
        </>
      )}
    </svg>
  );
}
