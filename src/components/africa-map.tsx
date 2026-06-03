import { useState } from "react";

/** Stylized Africa impact map — 54 country dots positioned on a simplified silhouette.
 *  Countries with active engagement light up in gold; the rest pulse faintly. */
const COUNTRIES: { code: string; name: string; x: number; y: number; active?: "project" | "ambassador" | "mission" }[] = [
  { code: "DZ", name: "Algeria", x: 360, y: 90 },
  { code: "AO", name: "Angola", x: 380, y: 430 },
  { code: "BJ", name: "Benin", x: 305, y: 260 },
  { code: "BW", name: "Botswana", x: 420, y: 490, active: "ambassador" },
  { code: "BF", name: "Burkina Faso", x: 280, y: 240 },
  { code: "BI", name: "Burundi", x: 470, y: 370 },
  { code: "CM", name: "Cameroon", x: 360, y: 290, active: "ambassador" },
  { code: "CV", name: "Cape Verde", x: 180, y: 220 },
  { code: "CF", name: "Central African Rep.", x: 410, y: 290 },
  { code: "TD", name: "Chad", x: 390, y: 230 },
  { code: "KM", name: "Comoros", x: 550, y: 425 },
  { code: "CG", name: "Congo", x: 385, y: 350 },
  { code: "CD", name: "DR Congo", x: 425, y: 350, active: "project" },
  { code: "CI", name: "Côte d'Ivoire", x: 255, y: 270 },
  { code: "DJ", name: "Djibouti", x: 520, y: 240 },
  { code: "EG", name: "Egypt", x: 460, y: 130, active: "ambassador" },
  { code: "GQ", name: "Equatorial Guinea", x: 340, y: 310 },
  { code: "ER", name: "Eritrea", x: 500, y: 210 },
  { code: "SZ", name: "Eswatini", x: 470, y: 510 },
  { code: "ET", name: "Ethiopia", x: 505, y: 270, active: "mission" },
  { code: "GA", name: "Gabon", x: 360, y: 335 },
  { code: "GM", name: "Gambia", x: 200, y: 240 },
  { code: "GH", name: "Ghana", x: 280, y: 275, active: "mission" },
  { code: "GN", name: "Guinea", x: 220, y: 255 },
  { code: "GW", name: "Guinea-Bissau", x: 200, y: 250 },
  { code: "KE", name: "Kenya", x: 510, y: 340, active: "ambassador" },
  { code: "LS", name: "Lesotho", x: 450, y: 525 },
  { code: "LR", name: "Liberia", x: 230, y: 285, active: "project" },
  { code: "LY", name: "Libya", x: 405, y: 140 },
  { code: "MG", name: "Madagascar", x: 555, y: 470, active: "ambassador" },
  { code: "MW", name: "Malawi", x: 485, y: 425 },
  { code: "ML", name: "Mali", x: 260, y: 215 },
  { code: "MR", name: "Mauritania", x: 220, y: 195 },
  { code: "MU", name: "Mauritius", x: 600, y: 470 },
  { code: "MA", name: "Morocco", x: 280, y: 110 },
  { code: "MZ", name: "Mozambique", x: 490, y: 460 },
  { code: "NA", name: "Namibia", x: 380, y: 480 },
  { code: "NE", name: "Niger", x: 340, y: 215 },
  { code: "NG", name: "Nigeria", x: 335, y: 260, active: "project" },
  { code: "RW", name: "Rwanda", x: 465, y: 360 },
  { code: "ST", name: "São Tomé", x: 320, y: 320 },
  { code: "SN", name: "Senegal", x: 200, y: 230 },
  { code: "SC", name: "Seychelles", x: 600, y: 380 },
  { code: "SL", name: "Sierra Leone", x: 215, y: 275 },
  { code: "SO", name: "Somalia", x: 555, y: 290 },
  { code: "ZA", name: "South Africa", x: 430, y: 520, active: "ambassador" },
  { code: "SS", name: "South Sudan", x: 460, y: 280 },
  { code: "SD", name: "Sudan", x: 460, y: 210, active: "mission" },
  { code: "TZ", name: "Tanzania", x: 490, y: 390 },
  { code: "TG", name: "Togo", x: 295, y: 270 },
  { code: "TN", name: "Tunisia", x: 370, y: 75 },
  { code: "UG", name: "Uganda", x: 480, y: 320 },
  { code: "ZM", name: "Zambia", x: 450, y: 430 },
  { code: "ZW", name: "Zimbabwe", x: 460, y: 470 },
  { code: "EH", name: "Western Sahara", x: 220, y: 145 },
];

const COLORS = {
  project: "var(--gold)",
  ambassador: "var(--orange-pa)",
  mission: "var(--green-pa)",
};

export function AfricaImpactMap() {
  const [hover, setHover] = useState<typeof COUNTRIES[number] | null>(null);
  const active = COUNTRIES.filter((c) => c.active).length;

  return (
    <div className="relative w-full">
      <svg viewBox="0 0 700 600" className="w-full h-auto" role="img" aria-label="Africa impact map">
        <defs>
          <radialGradient id="continent" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="oklch(0.25 0.06 270)" />
            <stop offset="100%" stopColor="oklch(0.18 0.04 270)" />
          </radialGradient>
        </defs>
        {/* Simplified continent silhouette */}
        <path
          d="M 280 60 Q 360 50 420 80 L 470 110 Q 510 140 490 180 L 530 220 Q 560 260 555 310 L 580 360 Q 600 410 570 460 L 540 490 Q 510 530 460 545 L 420 555 Q 380 560 360 540 L 340 510 Q 350 470 330 440 L 300 410 Q 280 380 290 350 L 270 320 Q 240 290 220 260 L 200 220 Q 190 180 215 150 L 240 110 Q 260 80 280 60 Z"
          fill="url(#continent)"
          stroke="oklch(1 0 0 / 0.08)"
          strokeWidth="1"
        />
        {COUNTRIES.map((c) => (
          <g key={c.code} onMouseEnter={() => setHover(c)} onMouseLeave={() => setHover(null)} style={{ cursor: "pointer" }}>
            {c.active && (
              <circle cx={c.x} cy={c.y} r="14" fill={COLORS[c.active]} opacity="0.18">
                <animate attributeName="r" values="8;18;8" dur="2.6s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.35;0.05;0.35" dur="2.6s" repeatCount="indefinite" />
              </circle>
            )}
            <circle
              cx={c.x}
              cy={c.y}
              r={c.active ? 4.5 : 2}
              fill={c.active ? COLORS[c.active] : "oklch(1 0 0 / 0.35)"}
              stroke={c.active ? "white" : "transparent"}
              strokeWidth="0.8"
            />
          </g>
        ))}
        {hover && (
          <g pointerEvents="none">
            <rect x={hover.x + 10} y={hover.y - 28} rx="6" width={hover.name.length * 7 + 24} height="24" fill="oklch(0.98 0.005 90)" />
            <text x={hover.x + 22} y={hover.y - 11} fontSize="12" fontWeight="600" fill="oklch(0.18 0.03 270)">{hover.name}</text>
          </g>
        )}
      </svg>

      <div className="mt-6 flex flex-wrap items-center gap-6 text-sm">
        <Legend color="var(--gold)" label="Active Projects" />
        <Legend color="var(--orange-pa)" label="Regional Ambassadors" />
        <Legend color="var(--green-pa)" label="Observation Missions" />
        <div className="ml-auto text-muted-foreground">
          <span className="text-foreground font-semibold">{active}</span> of 54 African nations engaged
        </div>
      </div>
    </div>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="h-3 w-3 rounded-full" style={{ background: color, boxShadow: `0 0 12px ${color}` }} />
      <span className="text-muted-foreground">{label}</span>
    </div>
  );
}
