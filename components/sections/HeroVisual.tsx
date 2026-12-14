/** A clean diagram of the five connected divisions around the G mark. No stock imagery. */
const nodes: { label: string; angle: number; future?: boolean }[] = [
  { label: "G-IT", angle: -90 },
  { label: "G-Digital", angle: -18 },
  { label: "G-Secure", angle: 54 },
  { label: "G-Supply", angle: 126 },
  { label: "G-Power", angle: 198 },
];

export function HeroVisual() {
  const cx = 230, cy = 210, r = 150;
  return (
    <svg viewBox="0 0 460 420" role="img" aria-label="Diagram: G-IT, G-Digital, G-Secure, G-Supply and G-Power connected around the G-Strategix mark" className="h-auto w-full max-w-[460px]">
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#1B3560" strokeWidth="1.5" strokeDasharray="3 7" />
      {nodes.map((n) => {
        const a = (n.angle * Math.PI) / 180;
        const x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
        return <line key={n.label} x1={cx} y1={cy} x2={x} y2={y} stroke="#00C2F2" strokeOpacity={n.future ? 0.25 : 0.6} strokeWidth="1.5" strokeDasharray={n.future ? "4 5" : undefined} />;
      })}
      <circle cx={cx} cy={cy} r="58" fill="#14284B" stroke="#00C2F2" strokeWidth="1.5" />
      <image href="/logo/g-mark-on-dark.svg" x={cx - 30} y={cy - 30} width="60" height="60" />
      {nodes.map((n) => {
        const a = (n.angle * Math.PI) / 180;
        const x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
        return (
          <g key={n.label}>
            <rect x={x - 54} y={y - 20} width="108" height={n.future ? 44 : 40} rx="10" fill="#0B1F3F" stroke={n.future ? "#5B6678" : "#00C2F2"} strokeWidth="1.5" strokeDasharray={n.future ? "4 4" : undefined} />
            <text x={x} y={n.future ? y - 2 : y + 5} textAnchor="middle" fill="#fff" fontSize="14" fontWeight="700" fontFamily="var(--font-inter), system-ui, sans-serif">{n.label}</text>
            {n.future && <text x={x} y={y + 14} textAnchor="middle" fill="#9FB3D1" fontSize="9" fontWeight="600" letterSpacing="1" fontFamily="var(--font-inter), system-ui, sans-serif">FUTURE PHASE</text>}
          </g>
        );
      })}
    </svg>
  );
}
