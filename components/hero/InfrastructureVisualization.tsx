import type { LucideIcon } from "lucide-react";
import { BrainCircuit, Cloud, Network, Server, ShieldCheck } from "lucide-react";

type Point = { x: number; y: number };

type DomainNode = Point & {
  id: string;
  label: string;
  color: string;
  icon: LucideIcon;
};

const BLUE = "#1C6FC0";
const VIOLET = "#6246EA";
const BRAND = "#E05A24";
const LIME = "#8CC63F";
const LEAF = "#2E8B3A";
const INK = "#0F1720";
const MUTED = "#9AA6B4";

const core: Point = { x: 320, y: 340 };
const cloud: DomainNode = { id: "cloud", label: "CLOUD", x: 320, y: 74, color: BLUE, icon: Cloud };
const security: DomainNode = { id: "security", label: "SECURITY", x: 320, y: 640, color: VIOLET, icon: ShieldCheck };

const providers = [
  { label: "AWS", x: 168, y: 200 },
  { label: "AZURE", x: 320, y: 192 },
  { label: "IBM CLOUD", x: 472, y: 200 },
];

const lowerNodes: DomainNode[] = [
  { id: "datacenter", label: "DATA CENTER", x: 132, y: 486, color: BLUE, icon: Server },
  { id: "network", label: "NETWORK", x: 320, y: 506, color: BLUE, icon: Network },
  { id: "ai", label: "AI / ML", x: 508, y: 486, color: VIOLET, icon: BrainCircuit },
];

const particles: (Point & { r: number; delay: number })[] = [
  { x: 72, y: 120, r: 1.2, delay: 0 },
  { x: 560, y: 96, r: 1.5, delay: 1.2 },
  { x: 604, y: 262, r: 1, delay: 2.4 },
  { x: 44, y: 300, r: 1.4, delay: 0.6 },
  { x: 110, y: 520, r: 1, delay: 3.1 },
  { x: 548, y: 540, r: 1.3, delay: 1.8 },
  { x: 250, y: 120, r: 0.9, delay: 2.8 },
  { x: 402, y: 258, r: 1.1, delay: 0.9 },
  { x: 236, y: 372, r: 1, delay: 3.6 },
  { x: 612, y: 402, r: 1.2, delay: 2.1 },
  { x: 24, y: 452, r: 0.9, delay: 1.5 },
  { x: 430, y: 590, r: 1, delay: 4 },
];

function curve(from: Point, to: Point, bend = 0): string {
  const midY = (from.y + to.y) / 2;
  return `M${from.x} ${from.y} C${from.x + bend} ${midY} ${to.x - bend} ${midY} ${to.x} ${to.y}`;
}

function plane(y: number, halfWidth: number, halfDepth: number): string {
  return `${core.x - halfWidth},${y} ${core.x},${y - halfDepth} ${core.x + halfWidth},${y} ${core.x},${y + halfDepth}`;
}

function Connection({ d, color, fast = false }: { d: string; color: string; fast?: boolean }) {
  return (
    <g>
      <path d={d} fill="none" stroke="url(#viz-line)" strokeWidth="1" />
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeOpacity="0.75"
        strokeWidth="1.25"
        strokeLinecap="round"
        className={fast ? "flow-line-fast" : "flow-line"}
      />
    </g>
  );
}

function IconNode({ node, size = 28 }: { node: DomainNode; size?: number }) {
  const Icon = node.icon;
  const iconSize = size * 0.72;
  return (
    <g>
      <circle cx={node.x} cy={node.y} r={size + 14} fill={node.color} fillOpacity="0.08" className="breathe" />
      <circle cx={node.x} cy={node.y + 3} r={size} fill={INK} fillOpacity="0.06" />
      <circle cx={node.x} cy={node.y} r={size} fill="#FFFFFF" stroke={node.color} strokeOpacity="0.55" strokeWidth="1.25" />
      <circle cx={node.x} cy={node.y} r={size - 6} fill={node.color} fillOpacity="0.06" />
      <Icon
        x={node.x - iconSize / 2}
        y={node.y - iconSize / 2}
        width={iconSize}
        height={iconSize}
        color={node.color}
        strokeWidth={1.5}
        aria-hidden="true"
      />
    </g>
  );
}

function NodeLabel({ node, offset }: { node: Point & { label: string }; offset: number }) {
  return (
    <text x={node.x} y={node.y + offset} textAnchor="middle" className="viz-label viz-label-strong">
      {node.label}
    </text>
  );
}

export function InfrastructureVisualization() {
  return (
    <svg
      viewBox="0 0 640 720"
      className="h-auto w-full overflow-visible"
      role="img"
      aria-labelledby="viz-title viz-desc"
    >
      <title id="viz-title">Inline Systems infrastructure topology</title>
      <desc id="viz-desc">
        An abstract network diagram. Cloud platforms connect down through an Inline core to data center, network and
        AI/ML layers, all enclosed by a security perimeter and managed around the clock.
      </desc>

      <defs>
        <linearGradient id="viz-line" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={MUTED} stopOpacity="0.6" />
          <stop offset="1" stopColor={MUTED} stopOpacity="0.3" />
        </linearGradient>
        <radialGradient id="viz-core-glow">
          <stop offset="0" stopColor={BRAND} stopOpacity="0.22" />
          <stop offset="0.5" stopColor={BRAND} stopOpacity="0.06" />
          <stop offset="1" stopColor={BRAND} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="viz-plane" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={BLUE} stopOpacity="0.07" />
          <stop offset="1" stopColor={VIOLET} stopOpacity="0.04" />
        </linearGradient>
      </defs>

      <g aria-hidden="true">
        {[200, 340, 496].map((y, index) => (
          <polygon
            key={y}
            points={plane(y, 250 - index * 8, 58)}
            fill="url(#viz-plane)"
            stroke={BLUE}
            strokeOpacity="0.14"
          />
        ))}

        <ellipse
          cx={core.x}
          cy={372}
          rx={306}
          ry={318}
          fill="none"
          stroke={VIOLET}
          strokeOpacity="0.35"
          className="flow-line"
          style={{ animationDuration: "40s" }}
        />

        {particles.map((particle) => (
          <circle
            key={`${particle.x}-${particle.y}`}
            cx={particle.x}
            cy={particle.y}
            r={particle.r}
            fill={MUTED}
            className="breathe"
            style={{ animationDelay: `${particle.delay}s` }}
          />
        ))}

        {providers.map((provider) => (
          <Connection key={`up-${provider.label}`} d={curve(cloud, provider)} color={BLUE} fast />
        ))}
        {providers.map((provider) => (
          <Connection key={`down-${provider.label}`} d={curve(provider, core)} color={BLUE} />
        ))}
        {lowerNodes.map((node) => (
          <Connection key={`core-${node.id}`} d={curve(core, node)} color={node.color} />
        ))}
        {lowerNodes.map((node) => (
          <Connection key={`sec-${node.id}`} d={curve(node, security)} color={VIOLET} fast />
        ))}
        <path d={`M${lowerNodes[0].x + 44} ${lowerNodes[0].y} H${lowerNodes[2].x - 44}`} stroke={MUTED} strokeOpacity="0.3" />

        <circle cx={core.x} cy={core.y} r="130" fill="url(#viz-core-glow)" />
        <circle
          cx={core.x}
          cy={core.y}
          r="74"
          fill="none"
          stroke={BRAND}
          strokeOpacity="0.55"
          strokeDasharray="1 6"
          className="orbit"
        />
        <circle cx={core.x} cy={core.y + 4} r="54" fill={INK} fillOpacity="0.07" />
        <circle cx={core.x} cy={core.y} r="54" fill="#FFFFFF" stroke={BRAND} strokeOpacity="0.7" strokeWidth="1.5" />
        <circle cx={core.x} cy={core.y} r="44" fill="none" stroke={LIME} strokeOpacity="0.7" strokeWidth="1.5" />
        <polygon
          points={[0, 60, 120, 180, 240, 300]
            .map((angle) => {
              const radians = ((angle - 90) * Math.PI) / 180;
              return `${core.x + 24 * Math.cos(radians)},${core.y + 24 * Math.sin(radians)}`;
            })
            .join(" ")}
          fill="rgb(224 90 36 / 0.1)"
          stroke={BRAND}
          strokeWidth="1.25"
        />
        <circle cx={core.x} cy={core.y} r="6" fill={BRAND} />
        <circle cx={core.x + 54} cy={core.y} r="4" fill={LEAF} />

        {providers.map((provider) => (
          <g key={provider.label}>
            <circle cx={provider.x} cy={provider.y} r="9" fill="#FFFFFF" stroke={INK} strokeOpacity="0.35" />
            <circle cx={provider.x} cy={provider.y} r="3" fill={BLUE} />
            <text x={provider.x} y={provider.y - 20} textAnchor="middle" className="viz-label viz-label-minor">
              {provider.label}
            </text>
          </g>
        ))}

        <IconNode node={cloud} size={33} />
        <IconNode node={security} size={29} />
        {lowerNodes.map((node) => (
          <IconNode key={node.id} node={node} size={29} />
        ))}

        <NodeLabel node={{ ...cloud, y: cloud.y - 48 }} offset={0} />
        <text x={core.x} y={core.y - 86} textAnchor="middle" className="viz-label" style={{ fill: "#C24615" }}>
          INLINE CORE
        </text>
        {lowerNodes.map((node) => (
          <NodeLabel key={`label-${node.id}`} node={node} offset={50} />
        ))}
        <NodeLabel node={security} offset={50} />
      </g>
    </svg>
  );
}
