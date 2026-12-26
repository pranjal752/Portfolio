import { CodeXml, FileUp, Wind, Database } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

const covers = {
  vayu: { name: "VAYU", label: "Air quality", color: "#68f3ce", base: "#04232c", Icon: Wind },
  nebula: { name: "Nebula", label: "Online judge", color: "#c5a4ff", base: "#190e36", Icon: CodeXml },
  droporbit: { name: "DropOrbit", label: "File sharing", color: "#77cfff", base: "#061d48", Icon: FileUp },
  chai: { name: "Chai", label: "Backend API", color: "#ffad73", base: "#341210", Icon: Database },
};

export function ProjectCover({ type }: { type: ProjectItem["visualType"] }) {
  const { name, label, color, base, Icon } = covers[type];
  const glow = `url(#glow-${type})`;
  const metal = `url(#metal-${type})`;

  return (
    <svg viewBox="0 0 800 400" aria-hidden="true" className="block w-full" style={{ background: base }}>
      <defs>
        <radialGradient id={`glow-${type}`}>
          <stop stopColor={color} stopOpacity=".65" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`metal-${type}`} x2="85%" y2="90%">
          <stop stopColor="white" />
          <stop offset=".32" stopColor={color} />
          <stop offset="1" stopColor={base} />
        </linearGradient>
        <pattern id={`dots-${type}`} width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="12" cy="12" r="1" fill={color} opacity=".24" />
        </pattern>
      </defs>
      <rect width="800" height="400" fill={`url(#dots-${type})`} />
      <circle cx="615" cy="200" r="355" fill={glow} opacity=".55" />
      {type === "vayu" && (
        <g>
          <circle cx="621" cy="173" r="105" fill={metal} />
          {Array.from({ length: 42 }, (_, i) => (
            <path key={i} d={`M-10 ${330+i*3} C350 ${450-i*4} 385 ${30+i*9} 575 ${170+i*5} S755 ${210+i*4} 840 ${15+i*7}`}
              fill="none" stroke={color} strokeOpacity={.9-i*.018} strokeWidth="1.6" />
          ))}
        </g>
      )}
      {type === "nebula" && (
        <g transform="translate(612 200) rotate(-28)">
          <circle r="196" fill={glow} />
          <circle r="124" fill={base} stroke={metal} strokeWidth="6" />
          {Array.from({ length: 22 }, (_, i) => (
            <ellipse key={i} rx={166+i*6} ry={20+i*2} stroke={color} fill="none" opacity={.95-i*.04} />
          ))}
          <path d="M-121 0A121 121 0 0 1 121 0Z" fill={base} />
          <path d="M-121 0A121 121 0 0 1 121 0Z" fill={glow} opacity=".5" />
          <circle cx="183" cy="-88" r="11" fill={metal} />
        </g>
      )}
      {type === "droporbit" && (
        <g transform="translate(611 200)">
          {[0,60,120].map(angle => (
            <g key={angle} transform={`rotate(${angle-20})`}>
              <ellipse rx="176" ry="73" fill="none" stroke={color} strokeWidth="2" />
              <circle cx="176" r="38" fill={glow} />
              <circle cx="176" r="13" fill={metal} />
            </g>
          ))}
          <circle r="61" fill={base} stroke={color} />
          <FileUp x="-30" y="-30" size={60} color="white" strokeWidth={1.5} />
        </g>
      )}
      {type === "chai" && (
        <g transform="translate(612 135)">
          {[130,65,0].map(y => (
            <g key={y} transform={`translate(0 ${y})`} stroke={color} strokeLinejoin="round" strokeWidth="2">
              <path d="M-148 0v24L0 101 148 24V0" fill={base} />
              <path d="M-148 0L0 -77 148 0 0 77Z" fill={metal} />
              <path d="M-124 26l29 15m7 4 6 3" strokeWidth="5" />
            </g>
          ))}
        </g>
      )}
      <Icon x="54" y="107" size={48} color={color} strokeWidth={1.8} />
      <text x="52" y="235" fill="white" fontSize="72" fontWeight="700" letterSpacing="-4">{name}</text>
      <text x="56" y="280" fill={color} fontFamily="monospace" fontSize="20" letterSpacing="4">{label.toUpperCase()}</text>
    </svg>
  );
}
