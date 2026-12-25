"use client";

import { useState } from "react";
import {
  Brain,
  Bot,
  Sparkles,
  MessageSquareCode,
  ScanEye,
  Activity,
  Target,
  Dices,
  SearchCode,
  Rocket,
  LineChart,
} from "lucide-react";

interface Node {
  id: string;
  label: string;
  x: number; // percent
  y: number; // percent
  connections: string[];
  projects: string[];
  icon: React.ElementType;
}

const NODES: Node[] = [
  {
    id: "ai",
    label: "Machine learning",
    x: 50,
    y: 8,
    connections: ["robot", "generative", "llm", "cv", "prob", "quant"],
    projects: [
      "Flow-Latent MPC",
      "LLM Scene-Graph Planner",
      "Unified Multi-Task Vision",
      "Embedding Quality + MoE",
      "Plutus Market Maker",
    ],
    icon: Brain,
  },
  {
    id: "robot",
    label: "Robot learning",
    x: 14,
    y: 32,
    connections: ["ai", "control"],
    projects: [
      "Flow-Latent MPC",
      "LLM Scene-Graph Planner",
      "Risk-Aware Stochastic MPC",
    ],
    icon: Bot,
  },
  {
    id: "generative",
    label: "Generative models",
    x: 38,
    y: 32,
    connections: ["ai", "robot", "control"],
    projects: ["Flow-Latent MPC"],
    icon: Sparkles,
  },
  {
    id: "llm",
    label: "LLM planning",
    x: 62,
    y: 32,
    connections: ["ai", "robot", "state"],
    projects: ["LLM Scene-Graph Planner"],
    icon: MessageSquareCode,
  },
  {
    id: "cv",
    label: "Computer vision",
    x: 86,
    y: 32,
    connections: ["ai", "state"],
    projects: ["Unified Multi-Task Vision", "QualityCast-MLOps"],
    icon: ScanEye,
  },
  {
    id: "control",
    label: "Stochastic control",
    x: 24,
    y: 58,
    connections: ["robot", "generative", "state", "auto"],
    projects: [
      "Risk-Aware Stochastic MPC",
      "M.Tech Thesis",
      "HRES Optimization",
      "Thrust-Limited Sliding-Mode Guidance",
    ],
    icon: Activity,
  },
  {
    id: "state",
    label: "State estimation",
    x: 62,
    y: 58,
    connections: ["llm", "cv", "control", "prob", "sysid", "auto"],
    projects: ["Adaptive Kalman Filtering + RLS", "SINDy-RLS", "M.Tech Thesis"],
    icon: Target,
  },
  {
    id: "prob",
    label: "Probabilistic modeling",
    x: 86,
    y: 58,
    connections: ["state", "ai", "quant"],
    projects: [
      "HRES Optimization",
      "Embedding Quality + MoE",
      "Risk-Aware Stochastic MPC",
      "Plutus Market Maker",
    ],
    icon: Dices,
  },
  {
    id: "sysid",
    label: "System identification",
    x: 28,
    y: 84,
    connections: ["state", "control", "auto"],
    projects: [
      "SINDy-RLS",
      "Adaptive Kalman Filtering + RLS",
      "Data-Driven Model Order Reduction",
    ],
    icon: SearchCode,
  },
  {
    id: "auto",
    label: "Autonomous systems",
    x: 55,
    y: 84,
    connections: ["control", "state", "robot"],
    projects: [
      "Flow-Latent MPC",
      "LLM Scene-Graph Planner",
      "Risk-Aware Stochastic MPC",
      "Thrust-Limited Sliding-Mode Guidance",
    ],
    icon: Rocket,
  },
  {
    id: "quant",
    label: "Quantitative systems",
    x: 82,
    y: 84,
    connections: ["ai", "prob"],
    projects: [
      "Plutus Market Maker",
      "Multi-Dimensional Return Forecasting",
      "Advanced Portfolio Optimization",
    ],
    icon: LineChart,
  },
];

export default function ResearchMap() {
  const [hover, setHover] = useState<string | null>(null);

  const hoveredNode = NODES.find((n) => n.id === hover);

  const activeSet = new Set(
    hover ? [hover, ...NODES.find((n) => n.id === hover)!.connections] : []
  );

  function isEdgeActive(a: Node, b: Node) {
    if (!hover) return false;
    return (
      (a.id === hover || b.id === hover) &&
      (a.connections.includes(b.id) || b.connections.includes(a.id))
    );
  }

  const edges: [Node, Node][] = [];

  NODES.forEach((n) => {
    n.connections.forEach((cId) => {
      const target = NODES.find((x) => x.id === cId);
      if (
        target &&
        !edges.some(
          ([a, b]) => (a === n && b === target) || (a === target && b === n)
        )
      ) {
        edges.push([n, target]);
      }
    });
  });

  return (
    <div>
      <div className="map__field">
        <svg className="edges" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {edges.map(([a, b]) => {
            const active = isEdgeActive(a, b);
            return (
              <line
                key={`${a.id}-${b.id}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={active ? "var(--color-accent)" : "var(--color-rule-2)"}
                strokeWidth={active ? 1.5 : 1}
                vectorEffect="non-scaling-stroke"
              />
            );
          })}
        </svg>

        {NODES.map((n) => {
          const Icon = n.icon;
          const state = hover === n.id ? "on" : hover && !activeSet.has(n.id) ? "off" : "idle";
          return (
            <button
              key={n.id}
              type="button"
              className="map__node"
              data-state={state}
              style={{ "--x": `${n.x}%`, "--y": `${n.y}%` } as React.CSSProperties}
              onMouseEnter={() => setHover(n.id)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(n.id)}
              onBlur={() => setHover(null)}
              onClick={() => setHover(n.id)}
            >
              <Icon size={16} aria-hidden="true" />
              {n.label}
            </button>
          );
        })}
      </div>

      <div className="map__panel" aria-live="polite">
        {hoveredNode ? (
          <p>
            <strong>{hoveredNode.label}:</strong> {hoveredNode.projects.join(", ")}
          </p>
        ) : (
          <p className="muted">Hover over or tap a research node to explore connected implementations and projects.</p>
        )}
      </div>
    </div>
  );
}
