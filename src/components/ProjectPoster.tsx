const RINGS = [
  { r: 62, names: ["Amazon", "Temu"], from: 20 },
  { r: 104, names: ["eBay", "TikTok Shop"], from: 150 },
];

/** Drawn cover for ProductHunt AI Engine, which has no public screenshots: one engine, four marketplaces. */
export function ProjectPoster({ title }: { title: string }) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" role="img" aria-label={`${title}: one engine reading four marketplaces`} className="h-full w-full">
        <defs>
          <radialGradient id="poster-core">
            <stop offset="0" stopColor="#ffd08a" />
            <stop offset="0.35" stopColor="#f59e0b" />
            <stop offset="1" stopColor="#7c3a06" />
          </radialGradient>
          <radialGradient id="poster-glow">
            <stop offset="0" stopColor="#f59e0b" stopOpacity="0.4" />
            <stop offset="1" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="200" cy="132" r="130" fill="url(#poster-glow)" />
        {RINGS.map(({ r, names, from }, ring) => (
          <g key={r}>
            <circle cx="200" cy="132" r={r} fill="none" stroke="#fff" strokeOpacity="0.16" strokeDasharray={ring ? "2 5" : undefined} />
            {names.map((name, i) => {
              const a = ((from + i * 180) * Math.PI) / 180;
              const x = 200 + Math.cos(a) * r;
              const y = 132 + Math.sin(a) * r * 0.82;
              const w = name.length * 7 + 22;
              return (
                <g key={name}>
                  <line x1="200" y1="132" x2={x.toFixed(1)} y2={y.toFixed(1)} stroke="#f59e0b" strokeOpacity="0.5" />
                  <rect x={(x - w / 2).toFixed(1)} y={(y - 12).toFixed(1)} width={w} height="24" rx="12" fill="#14100b" stroke="#fff" strokeOpacity="0.22" />
                  <text x={x.toFixed(1)} y={(y + 4).toFixed(1)} textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#fff">
                    {name}
                  </text>
                </g>
              );
            })}
          </g>
        ))}
        <circle cx="200" cy="132" r="25" fill="url(#poster-core)" />
        <text x="200" y="137" textAnchor="middle" fontSize="14" fontWeight="800" fill="#1c1003">
          AI
        </text>
      </svg>
    </div>
  );
}
