"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/components/motion";

type NodeSpec = {
  id: string;
  label: string;
  x: number;
  y: number;
  w: number;
  icon: IconName;
  value?: string;
};

type IconName = "doc" | "chat" | "mail" | "chart" | "people" | "spark" | "clock" | "coin" | "bolt";

const wideInputs: NodeSpec[] = [
  { id: "invoices", label: "Invoices", x: 130, y: 78, w: 176, icon: "doc" },
  { id: "tickets", label: "Support tickets", x: 130, y: 198, w: 196, icon: "chat" },
  { id: "emails", label: "Emails", x: 130, y: 318, w: 156, icon: "mail" },
  { id: "reports", label: "Reports", x: 130, y: 438, w: 164, icon: "chart" },
  { id: "crm", label: "CRM", x: 130, y: 558, w: 140, icon: "people" },
];

const wideAgent: NodeSpec = { id: "agent", label: "NSM agent", x: 490, y: 318, w: 188, icon: "spark" };

const wideOutputs: NodeSpec[] = [
  { id: "hours", label: "Hours saved", x: 820, y: 150, w: 188, icon: "clock" },
  { id: "cost", label: "Cost down", x: 820, y: 318, w: 176, icon: "coin" },
  { id: "response", label: "Response time", x: 820, y: 486, w: 196, icon: "bolt" },
];

const compactTop: NodeSpec[] = [
  { id: "invoices", label: "Invoices", x: 118, y: 58, w: 150, icon: "doc" },
  { id: "tickets", label: "Tickets", x: 320, y: 58, w: 140, icon: "chat" },
  { id: "emails", label: "Emails", x: 508, y: 58, w: 140, icon: "mail" },
  { id: "reports", label: "Reports", x: 210, y: 132, w: 146, icon: "chart" },
  { id: "crm", label: "CRM", x: 420, y: 132, w: 120, icon: "people" },
];

const compactAgent: NodeSpec = { id: "agent", label: "NSM agent", x: 320, y: 230, w: 176, icon: "spark" };

const compactOutputs: NodeSpec[] = [
  { id: "hours", label: "Hours saved", x: 118, y: 340, w: 168, icon: "clock" },
  { id: "cost", label: "Cost down", x: 320, y: 340, w: 156, icon: "coin" },
  { id: "response", label: "Response", x: 508, y: 340, w: 150, icon: "bolt" },
];

function Icon({ name }: { name: IconName }) {
  const common = { fill: "none", stroke: "#3B82F6", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (name === "doc") {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M4 2.5h5l3 3V13.5H4v-11z" {...common} />
        <path d="M9 2.5V6h3M6 8.5h4M6 11h3" {...common} />
      </svg>
    );
  }
  if (name === "chat") {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M3 3.5h10v7H8l-2.5 2v-2H3v-7z" {...common} />
      </svg>
    );
  }
  if (name === "mail") {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M2.5 4.5h11v7h-11v-7z" {...common} />
        <path d="M3 5l5 3.5L13 5" {...common} />
      </svg>
    );
  }
  if (name === "chart") {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M3 13V8M7 13V4M11 13V6.5M14 13H2" {...common} />
      </svg>
    );
  }
  if (name === "people") {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
        <circle cx="6" cy="5.5" r="1.7" {...common} />
        <circle cx="11" cy="6" r="1.4" {...common} />
        <path d="M2.8 12.5c.4-2 1.8-3 3.2-3s2.8 1 3.2 3M9.2 9.6c1.1-.2 2.2.3 2.8 1.4.4.8.6 1.5.6 1.5" {...common} />
      </svg>
    );
  }
  if (name === "clock") {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
        <circle cx="8" cy="8" r="5" {...common} />
        <path d="M8 5.2V8l2 1.4" {...common} />
      </svg>
    );
  }
  if (name === "coin") {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
        <ellipse cx="8" cy="5" rx="4.2" ry="1.8" {...common} />
        <path d="M3.8 5v4c0 1 1.9 1.8 4.2 1.8s4.2-.8 4.2-1.8V5" {...common} />
      </svg>
    );
  }
  if (name === "bolt") {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M9 2.5L4.5 9H8l-1 4.5L12 7H8.5L9 2.5z" {...common} />
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M8 2.5l1.2 3.2L12.5 7 9.2 8.3 8 11.5 6.8 8.3 3.5 7l3.3-1.3L8 2.5z" {...common} />
    </svg>
  );
}

function curve(from: NodeSpec, to: NodeSpec) {
  const x1 = from.x + from.w / 2;
  const x2 = to.x - to.w / 2;
  const mid = (x1 + x2) / 2;
  return `M ${x1} ${from.y} C ${mid} ${from.y}, ${mid} ${to.y}, ${x2} ${to.y}`;
}

function Diagram({
  inputs,
  agent,
  outputs,
  viewBox,
  reduced,
  metrics,
  id,
  captionY,
}: {
  inputs: NodeSpec[];
  agent: NodeSpec;
  outputs: NodeSpec[];
  viewBox: string;
  reduced: boolean;
  metrics: Record<string, string>;
  id: string;
  captionY: number;
}) {
  const shown = outputs.map((node) => ({ ...node, value: metrics[node.id] }));
  const links = [
    ...inputs.map((node) => curve(node, agent)),
    ...shown.map((node) => curve(agent, node)),
  ];
  return (
    <svg className="h-full w-full" viewBox={viewBox} role="img" aria-label="Illustrative flow from everyday work through an NSM agent to hours saved, cost down, and faster response.">
      <defs>
        <pattern id={`${id}-dots`} width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="1.2" cy="1.2" r="1.1" fill="#3B82F6" opacity="0.45" />
        </pattern>
        <radialGradient id={`${id}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.55" />
          <stop offset="55%" stopColor="#3B82F6" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}-blur`} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id}-dots)`} />
      <ellipse cx={agent.x} cy={agent.y} rx="210" ry="150" fill={`url(#${id}-glow)`} />
      {links.map((d) => (
        <g key={d}>
          <path d={d} fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.6" />
          <path d={d} fill="none" stroke="#3B82F6" strokeWidth="2.2" strokeLinecap="round" className={reduced ? "" : "hero-flow"} pathLength={100} />
          {reduced ? null : (
            <circle r="4.5" fill="#fff">
              <animateMotion dur="2.6s" repeatCount="indefinite" path={d} />
            </circle>
          )}
        </g>
      ))}
      {inputs.map((node) => (
        <FlowNode key={node.id} node={node} />
      ))}
      <FlowNode node={agent} focal filterId={`${id}-blur`} />
      {shown.map((node) => (
        <FlowNode key={node.id} node={node} />
      ))}
      <text x="50%" y={captionY} textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="13" fontFamily="ui-sans-serif, system-ui, sans-serif">
        Illustrative
      </text>
    </svg>
  );
}

function FlowNode({ node, focal = false, filterId }: { node: NodeSpec; focal?: boolean; filterId?: string }) {
  const h = focal ? 74 : node.value ? 62 : 48;
  return (
    <g transform={`translate(${node.x} ${node.y})`} filter={focal && filterId ? `url(#${filterId})` : undefined}>
      <rect x={-node.w / 2} y={-h / 2} width={node.w} height={h} rx={h / 2} fill={focal ? "#102047" : "#070707"} stroke="#3B82F6" strokeWidth={focal ? 2.4 : 1.4} />
      <g transform={`translate(${-node.w / 2 + 16} ${node.value ? -8 : -8})`}>
        <Icon name={node.icon} />
      </g>
      <text x={-node.w / 2 + 40} y={node.value ? -4 : 5} fill="#fff" fontSize={focal ? 18 : 15} fontFamily="ui-sans-serif, system-ui, sans-serif">
        {node.label}
      </text>
      {node.value ? (
        <text x={-node.w / 2 + 40} y={16} fill="#93C5FD" fontSize="14" fontFamily="ui-monospace, monospace">
          {node.value}
        </text>
      ) : null}
    </g>
  );
}

export function HeroFlow() {
  const reduced = useReducedMotion();
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(() => setTick((value) => value + 1), 1100);
    return () => window.clearInterval(timer);
  }, [reduced]);
  const metrics = {
    hours: `${126 + (tick % 8)}h`,
    cost: `${16 + (tick % 6)}%`,
    response: `${(4.6 - (tick % 5) * 0.2).toFixed(1)}m`,
  };
  return (
    <div className="relative h-full w-full">
      <div className="h-full w-full lg:hidden">
        <Diagram id="compact" inputs={compactTop} agent={compactAgent} outputs={compactOutputs} viewBox="0 0 640 470" captionY={456} reduced={reduced} metrics={metrics} />
      </div>
      <div className="hidden h-full w-full lg:block">
        <Diagram id="wide" inputs={wideInputs} agent={wideAgent} outputs={wideOutputs} viewBox="0 0 980 640" captionY={624} reduced={reduced} metrics={metrics} />
      </div>
    </div>
  );
}
