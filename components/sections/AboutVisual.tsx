/**
 * Original illustration for the About page: a workstation connected to the divisions.
 * To use a real photograph instead, replace this component with next/image and a file in /public/images.
 */
const nodes = [
  { x: 74, y: 150, label: "G-SECURE", icon: "shield" },
  { x: 486, y: 150, label: "G-IT", icon: "server" },
  { x: 100, y: 330, label: "G-DIGITAL", icon: "code" },
  { x: 460, y: 330, label: "G-SUPPLY", icon: "box" },
] as const;

function Icon({ kind }: { kind: (typeof nodes)[number]["icon"] }) {
  const p = { fill: "none", stroke: "#fff", strokeWidth: 2.4, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  if (kind === "shield") return (<g {...p}><path d="M0 -15L12 -10V0C12 8 6 13 0 16C-6 13 -12 8 -12 0V-10Z" /><path d="M-5 0L-1 4L6 -4" stroke="#00C2F2" /></g>);
  if (kind === "server") return (<g {...p}><rect x="-13" y="-15" width="26" height="9" rx="2" /><rect x="-13" y="-4" width="26" height="9" rx="2" /><rect x="-13" y="7" width="26" height="9" rx="2" /><path d="M-8 -10.5h.1M-8 0.5h.1M-8 11.5h.1" stroke="#00C2F2" strokeWidth={3.2} /></g>);
  if (kind === "code") return (<g {...p}><path d="M-6 -9L-15 0L-6 9M6 -9L15 0L6 9" /><path d="M2 -12L-2 12" stroke="#00C2F2" /></g>);
  return (<g {...p}><path d="M0 -15L14 -8V8L0 15L-14 8V-8Z" /><path d="M-14 -8L0 0L14 -8M0 0V15" stroke="#00C2F2" /></g>);
}

export function AboutVisual() {
  return (
    <svg viewBox="0 0 560 420" role="img" aria-label="Illustration: a workstation connected to security, IT, digital and supply services" className="h-auto w-full rounded-3xl shadow-card">
      <defs>
        <radialGradient id="av-glow" cx="50%" cy="42%" r="55%"><stop offset="0%" stopColor="#00C2F2" stopOpacity="0.28" /><stop offset="100%" stopColor="#00C2F2" stopOpacity="0" /></radialGradient>
        <pattern id="av-dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#1B3560" /></pattern>
      </defs>
      <rect width="560" height="420" rx="24" fill="#0B1F3F" />
      <rect width="560" height="420" rx="24" fill="url(#av-dots)" />
      <rect width="560" height="420" rx="24" fill="url(#av-glow)" />

      {nodes.map((n) => (<line key={n.label} x1={n.x} y1={n.y} x2="280" y2="190" stroke="#00C2F2" strokeOpacity="0.45" strokeWidth="1.6" strokeDasharray="5 6" />))}

      {/* monitor */}
      <rect x="150" y="88" width="260" height="170" rx="14" fill="#14284B" stroke="#1B3560" strokeWidth="2" />
      <rect x="164" y="102" width="232" height="142" rx="8" fill="#0B1F3F" />
      <circle cx="178" cy="115" r="3.2" fill="#00C2F2" /><circle cx="190" cy="115" r="3.2" fill="#2A4A7C" /><circle cx="202" cy="115" r="3.2" fill="#2A4A7C" />
      {[0, 1, 2, 3, 4].map((i) => (<rect key={i} x={180 + i * 22} y={226 - [34, 52, 40, 66, 82][i]} width="14" height={[34, 52, 40, 66, 82][i]} rx="3" fill={i === 4 ? "#00C2F2" : "#2A4A7C"} />))}
      <polyline points="180,196 202,176 224,186 246,160 268,140" fill="none" stroke="#00C2F2" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="296" y="132" width="86" height="8" rx="4" fill="#2A4A7C" /><rect x="296" y="150" width="64" height="8" rx="4" fill="#2A4A7C" /><rect x="296" y="168" width="78" height="8" rx="4" fill="#2A4A7C" />
      <rect x="296" y="196" width="86" height="30" rx="8" fill="none" stroke="#00C2F2" strokeOpacity="0.7" strokeWidth="1.5" />
      <rect x="265" y="258" width="30" height="26" fill="#14284B" /><rect x="222" y="284" width="116" height="9" rx="4.5" fill="#1B3560" />

      {/* G mark badge */}
      <circle cx="280" cy="44" r="32" fill="#14284B" stroke="#00C2F2" strokeWidth="1.6" />
      <image href="/logo/g-mark-on-dark.svg" x="262" y="26" width="36" height="36" />
      <line x1="280" y1="76" x2="280" y2="88" stroke="#00C2F2" strokeOpacity="0.6" strokeWidth="1.6" />

      {nodes.map((n) => (
        <g key={n.label}>
          <circle cx={n.x} cy={n.y} r="34" fill="#14284B" stroke="#00C2F2" strokeWidth="1.6" />
          <g transform={`translate(${n.x} ${n.y})`}><Icon kind={n.icon} /></g>
          <text x={n.x} y={n.y + 56} textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="700" letterSpacing="1.4" fontFamily="var(--font-inter), system-ui, sans-serif">{n.label}</text>
        </g>
      ))}
    </svg>
  );
}
