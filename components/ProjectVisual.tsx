"use client";

import { motion } from "framer-motion";

const drawVariant = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: { pathLength: 1, opacity: 1, transition: { duration: 1.4, ease: [0.16, 1, 0.3, 1] as const } }
};

<defs>
  <marker
    id="sindy-arrow"
    markerWidth="8"
    markerHeight="8"
    refX="6"
    refY="3"
    orient="auto"
  >
    <path d="M0,0 L6,3 L0,6 Z" fill="var(--viz-data)" />
  </marker>
</defs>

function FlowLatentMPCViz() {
  const drawVariant = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: { pathLength: 1, opacity: 1 },
  };

  const fadeVariant = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  return (
    <svg role="img" aria-label="Diagram of flow matching proposing trajectories scored by a V-JEPA latent cost" viewBox="0 0 540 320" className="h-full w-full" style={{ background: "transparent" }}>
      {/* GLOW FILTERS */}
      <defs>
        <filter id="glow-gold" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        <filter id="glow-teal" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* BACKGROUND GRID */}
      <g stroke="var(--color-rule)" strokeWidth={1}>
        {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((y) => (
          <line key={`h-${y}`} x1="0" y1={y} x2="540" y2={y} />
        ))}
        {[0, 60, 120, 180, 240, 300, 360, 420, 480, 540].map((x) => (
          <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="320" />
        ))}
      </g>

      {/* PIPELINE ARCHITECTURE (Left Side) */}
      {/* 1. Observation Image */}
      <motion.rect x="20" y="135" width="30" height="30" rx="4" fill="none" stroke="var(--color-muted)" strokeWidth={1.5} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeVariant} transition={{ delay: 0.1 }} />
      <motion.circle cx="35" cy="150" r="6" fill="none" stroke="var(--color-muted)" strokeWidth={1.5} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeVariant} transition={{ delay: 0.1 }} />
      <text x="35" y="180" textAnchor="middle" fontSize="10" fill="var(--color-muted)">O_t</text>

      {/* 2. V-JEPA Encoder */}
      <motion.path d="M 55 150 L 85 150" stroke="var(--color-rule-2)" strokeWidth={1.5} strokeDasharray="3 3" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={drawVariant} transition={{ delay: 0.3 }} />
      <motion.rect x="85" y="130" width="40" height="40" rx="6" fill="var(--color-paper-3)" stroke="var(--viz-data)" strokeWidth={1.5} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeVariant} transition={{ delay: 0.5 }} />
      <text x="105" y="154" textAnchor="middle" fontSize="12" fill="var(--viz-data)">E_ψ</text>

      {/* 3. Initial Latent State z_t */}
      <motion.path d="M 125 150 L 155 150" stroke="var(--color-rule-2)" strokeWidth={1.5} strokeDasharray="3 3" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={drawVariant} transition={{ delay: 0.7 }} />
      <motion.circle cx="165" cy="150" r="8" fill="var(--viz-data)" filter="url(#glow-teal)" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeVariant} transition={{ delay: 0.9 }} />
      <text x="165" y="172" textAnchor="middle" fontSize="10" fill="var(--viz-data)">z_t</text>

      {/* LATENT GOAL (Right Side) */}
      <motion.circle cx="480" cy="150" r="8" fill="none" stroke="var(--viz-pick)" strokeWidth={2} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeVariant} transition={{ delay: 0.9 }} />
      <motion.circle cx="480" cy="150" r="16" fill="none" stroke="var(--viz-pick)" strokeWidth={1} strokeDasharray="2 4" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeVariant} transition={{ delay: 0.9 }} />
      <text x="480" y="176" textAnchor="middle" fontSize="11" fill="var(--viz-pick)">z_goal</text>

      {/* FLOW MATCHING: 16 CANDIDATE ROLLOUTS */}
      {/* We draw 7 visually distinct bezier curves to represent the N=16 batch */}
      {[
        "M165,150 C240,60  340,60  440,75",
        "M165,150 C230,100 320,80  420,100",
        "M165,150 C260,130 360,110 460,115",
        "M165,150 C240,200 340,240 430,220",
        "M165,150 C260,250 350,280 440,260",
        "M165,150 C220,180 300,210 400,190"
      ].map((d, i) => (
        <g key={i}>
          {/* Rollout trajectory */}
          <motion.path
            d={d}
            fill="none"
            stroke="var(--color-rule-2)"
            strokeWidth={1.5}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={drawVariant}
            transition={{ duration: 1.2, delay: 1.2 + i * 0.1 }}
          />
          {/* V-JEPA Distance Evaluation (Cost J) - Dashed line to goal */}
          <motion.path
            d={`M${d.slice(-7)} L480,150`}
            fill="none"
            stroke="var(--viz-risk)" // Red error line
            strokeWidth={1}
            strokeDasharray="2 3"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={drawVariant}
            transition={{ duration: 0.5, delay: 2.5 + i * 0.05 }}
          />
        </g>
      ))}

      {/* OPTIMAL TRAJECTORY (Selected by V-JEPA) */}
      <g>
        {/* The thick gold curve */}
        <motion.path
          d="M165,150 C260,160 360,130 472,148"
          fill="none"
          stroke="var(--viz-pick)"
          strokeWidth={3}
          filter="url(#glow-gold)"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={drawVariant}
          transition={{ duration: 1.5, delay: 3.2 }}
        />
        {/* H_ver = 5 Discrete Rollout Steps along the optimal curve */}
        {[
          { cx: 215, cy: 153 },
          { cx: 275, cy: 153 },
          { cx: 335, cy: 147 },
          { cx: 395, cy: 142 },
          { cx: 460, cy: 145 },
        ].map((pt, i) => (
          <motion.circle
            key={`step-${i}`}
            cx={pt.cx}
            cy={pt.cy}
            r="3"
            fill="#bg"
            stroke="var(--viz-pick)"
            strokeWidth={1.5}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeVariant}
            transition={{ duration: 0.3, delay: 3.5 + i * 0.2 }}
          />
        ))}
      </g>

      {/* TERMINAL UI & LABELS */}
      <motion.g initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeVariant} transition={{ delay: 4.5 }}>
        
        {/* Top Left Header */}
        <rect x="20" y="20" width="230" height="26" rx="3" fill="var(--color-paper-3)" stroke="var(--color-rule-2)" />
        <text x="30" y="36" fontSize="15" fill="var(--viz-data)">
          Robomimic, 7D actions
        </text>

        {/* Cost Function Math (Bottom Center) */}
        <rect x="150" y="270" width="240" height="30" rx="4" fill="var(--color-paper)" stroke="var(--viz-pick)" strokeWidth={1} />
        <text x="270" y="289" textAnchor="middle" fontSize="14" fill="var(--color-ink)">
          J(a) = || ẑ_&#123;t+5&#125; - z_goal ||₁
        </text>

        {/* Step Annotations */}
        <text x="250" y="60" textAnchor="middle" fontSize="13" fill="var(--color-muted)">
          1. Flow Matching proposes N=16 trajectories
        </text>
        <text x="250" y="255" textAnchor="middle" fontSize="13" fill="var(--viz-risk)">
          2. V-JEPA evaluates L1 Latent Cost
        </text>

      </motion.g>
    </svg>
  );
}

function SceneGraphViz() {
  const nodes = [
    { x: 60, y: 60, label: "table" },
    { x: 150, y: 40, label: "plate" },
    { x: 150, y: 120, label: "cup" },
    { x: 260, y: 80, label: "counter" },
    { x: 360, y: 60, label: "sink" },
    { x: 360, y: 140, label: "dishwasher" }
  ];
  const edges: [number, number][] = [
    [0, 1],
    [0, 2],
    [0, 3],
    [3, 4],
    [3, 5]
  ];
  return (
    <svg role="img" aria-label="Diagram of a 3D scene graph linking kitchen objects" viewBox="0 0 460 220" className="h-full w-full">
      {edges.map(([a, b], i) => (
        <motion.line
          key={i}
          x1={nodes[a].x}
          y1={nodes[a].y}
          x2={nodes[b].x}
          y2={nodes[b].y}
          stroke="color-mix(in oklab, var(--viz-data) 67%, transparent)"
          strokeWidth={1.3}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 * i }}
        />
      ))}
      {nodes.map((n, i) => (
        <motion.g
          key={i}
          initial={{ opacity: 0, scale: 0.6 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.12 * i }}
        >
          <circle cx={n.x} cy={n.y} r={7} fill="var(--color-paper-2)" stroke={i === 3 ? "var(--viz-pick)" : "var(--viz-data)"} strokeWidth={1.5} />
          <text x={n.x} y={n.y - 14} textAnchor="middle" fontSize="10" fill="var(--color-ink-2)">
            {n.label}
          </text>
        </motion.g>
      ))}
      <text x="20" y="200" fontSize="9.5" fill="var(--color-muted)">
        depth scan → hierarchical 3D scene graph → grounded LLM plan
      </text>
    </svg>
  );
}

function StochasticControlViz() {
  const drawVariant = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: { pathLength: 1, opacity: 1 },
  };

  const fadeVariant = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  return (
    <svg role="img" aria-label="Diagram of an MPC horizon with a CVaR tail-risk boundary" viewBox="0 0 540 320" className="h-full w-full" style={{ background: "transparent" }}>
      <defs>
        {/* Glow Filters */}
        <filter id="glow-gold" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        <filter id="glow-red" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        {/* Danger Zone Gradient */}
        <linearGradient id="cvar-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--viz-risk)" stopOpacity="0.3" />
          <stop offset="100%" stopColor="var(--viz-risk)" stopOpacity="0.0" />
        </linearGradient>
      </defs>

      {/* BACKGROUND GRID */}
      <g stroke="var(--color-rule)" strokeWidth={1}>
        {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((y) => (
          <line key={`h-${y}`} x1="0" y1={y} x2="540" y2={y} />
        ))}
        {[0, 60, 120, 180, 240, 300, 360, 420, 480, 540].map((x) => (
          <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="320" />
        ))}
      </g>

      {/* TIME DIVIDER (t = 0) */}
      <motion.line
        x1="180" y1="0" x2="180" y2="320"
        stroke="var(--color-muted)" strokeWidth={1.5} strokeDasharray="4 4"
        initial="hidden" whileInView="visible" viewport={{ once: true }} variants={drawVariant} transition={{ duration: 1 }}
      />
      <motion.text x="170" y="30" textAnchor="end" fontSize="10" fill="var(--color-muted)" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeVariant} transition={{ delay: 1 }}>
        PAST (SENSOR DATA)
      </motion.text>
      <motion.text x="190" y="30" textAnchor="start" fontSize="10" fill="var(--viz-pick)" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeVariant} transition={{ delay: 1 }}>
        FUTURE (MPC HORIZON) →
      </motion.text>

      {/* 1. NOISY TIME-SERIES DATA (Raw Sensors / Market Data) */}
      <motion.path
        d="M 0,160 L 15,120 L 30,190 L 45,140 L 60,170 L 75,130 L 90,180 L 105,150 L 120,175 L 135,145 L 150,165 L 165,155 L 180,160"
        fill="none" stroke="var(--color-rule-2)" strokeWidth={1.5}
        initial="hidden" whileInView="visible" viewport={{ once: true }} variants={drawVariant} transition={{ duration: 1, delay: 0.2 }}
      />
      
      {/* 2. STATE ESTIMATOR (Filtered state tracking) */}
      <motion.path
        d="M 0,155 C 50,155 100,165 180,160"
        fill="none" stroke="var(--viz-data)" strokeWidth={2.5}
        initial="hidden" whileInView="visible" viewport={{ once: true }} variants={drawVariant} transition={{ duration: 1, delay: 0.8 }}
      />
      <motion.circle cx="180" cy="160" r="5" fill="var(--color-ink)" stroke="var(--viz-data)" strokeWidth={2} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeVariant} transition={{ delay: 1.8 }} />
      <motion.text x="180" y="145" textAnchor="middle" fontSize="10" fill="var(--viz-data)" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeVariant} transition={{ delay: 1.8 }}>
        ESTIMATED STATE
      </motion.text>

      {/* 3. CVaR RISK BOUNDARY (Non-Stationary Threat/Obstacle) */}
      <motion.g initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeVariant} transition={{ delay: 2 }}>
        <path d="M 240,320 Q 320,180 540,170 L 540,320 Z" fill="url(#cvar-grad)" />
        <path d="M 240,320 Q 320,180 540,170" fill="none" stroke="var(--viz-risk)" strokeWidth={2} strokeDasharray="6 4" filter="url(#glow-red)" />
        <text x="530" y="190" textAnchor="end" fontSize="11" fill="var(--viz-risk)" fontWeight="bold">
          CVaR TAIL-RISK BOUNDARY
        </text>
      </motion.g>

      {/* 4. BASELINE TRAJECTORY (The dangerous projection before control) */}
      <motion.path
        d="M 180,160 C 260,160 340,210 540,240"
        fill="none" stroke="var(--color-muted)" strokeWidth={2} strokeDasharray="3 3"
        initial="hidden" whileInView="visible" viewport={{ once: true }} variants={drawVariant} transition={{ duration: 1.5, delay: 2.5 }}
      />
      <motion.circle cx="350" cy="205" r="8" fill="none" stroke="var(--viz-risk)" strokeWidth={2} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeVariant} transition={{ delay: 3.5 }} />
      <motion.text x="350" y="225" textAnchor="middle" fontSize="10" fill="var(--viz-risk)" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeVariant} transition={{ delay: 3.5 }}>
        COLLISION / MARGIN CALL
      </motion.text>

      {/* 5. DYNAMIC REPLANNING (Stochastic MPC / Asset Rebalancing) */}
      <g>
        {/* Uncertainty Envelope for the safe path */}
        <motion.path
          d="M 180,160 C 260,130 380,80 540,70 L 540,110 C 380,120 260,170 180,160 Z"
          fill="var(--viz-pick)" opacity="0.15"
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeVariant} transition={{ delay: 4.5 }}
        />
        {/* Optimal Safe Path */}
        <motion.path
          d="M 180,160 C 260,150 380,100 540,90"
          fill="none" stroke="var(--viz-pick)" strokeWidth={3} filter="url(#glow-gold)"
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={drawVariant} transition={{ duration: 1.5, delay: 4.2 }}
        />
        {/* MPC Horizon Step Nodes */}
        {[
          { cx: 240, cy: 153 },
          { cx: 300, cy: 140 },
          { cx: 360, cy: 122 },
          { cx: 420, cy: 107 },
          { cx: 480, cy: 96 },
        ].map((pt, i) => (
          <motion.circle
            key={`step-${i}`}
            cx={pt.cx}
            cy={pt.cy}
            r="3.5"
            fill="var(--color-paper-2)"
            stroke="var(--viz-pick)"
            strokeWidth={1.5}
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeVariant} transition={{ duration: 0.3, delay: 4.5 + i * 0.15 }}
          />
        ))}
      </g>

      {/* TERMINAL UI & LABELS */}
      <motion.g initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeVariant} transition={{ delay: 5.5 }}>
        
        {/* Top Right Header */}
        <rect x="360" y="20" width="160" height="24" rx="3" fill="var(--color-paper-3)" stroke="var(--viz-pick)" strokeWidth={1} />
        <text x="440" y="36" textAnchor="middle" fontSize="10" fill="var(--viz-pick)" letterSpacing="1">
          STOCHASTIC RE-PLAN
        </text>

      </motion.g>
    </svg>
  );
}

function HRESViz() {
  const inputs = [
    { y: 35, label: "Solar Δ-GMM" },
    { y: 85, label: "Wind Clusters" },
    { y: 135, label: "BESS Degrad." }
  ];

  return (
    <svg role="img" aria-label="Diagram of hybrid renewable sizing and 15-year risk assessment" viewBox="0 0 460 220" className="h-full w-full">
      {/* 1. WEATHER GENERATION (INPUTS) */}
      {inputs.map((input, i) => (
        <motion.g
          key={i}
          initial={{ opacity: 0, x: -8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.15 }}
        >
          <rect x="15" y={input.y - 14} width="90" height="28" rx="4" fill="var(--color-paper-3)" stroke="var(--color-rule-2)" strokeWidth={1.2} />
          <text x="60" y={input.y + 4} textAnchor="middle" fontSize="9" fill="var(--color-ink)">
            {input.label}
          </text>
        </motion.g>
      ))}

      {/* Connection Lines 1 -> 2 */}
      <motion.g
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        stroke="var(--color-rule-2)"
        strokeWidth={1}
        fill="none"
      >
        <path d="M 105 35 L 125 35 L 125 85 L 155 85" />
        <path d="M 105 85 L 155 85" />
        <path d="M 105 135 L 125 135 L 125 85 L 155 85" />
      </motion.g>

      {/* 2. ENDOGENOUS SIZING (PARETO FRONT) */}
      <motion.g
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.8 }}
      >
        {/* Axes */}
        <polyline points="165,35 165,150 265,150" stroke="var(--color-muted)" strokeWidth={1} fill="none" />
        <text x="165" y="25" fontSize="8" fill="var(--color-muted)">PPA Penalty</text>
        <text x="265" y="145" textAnchor="end" fontSize="8" fill="var(--color-muted)">CapEx</text>

        {/* Pareto Curve */}
        <path d="M 175 50 Q 185 130 255 135" stroke="var(--color-muted)" strokeWidth={1.5} fill="none" />
      </motion.g>

      {/* Pareto Architectures */}
      <motion.g initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 1.2 }}>
        {/* Arch A: Lean / Risky */}
        <circle cx="177" cy="62" r="3" fill="var(--viz-pick)" />
        <text x="184" y="65" fontSize="8" fill="var(--viz-pick)">Lean (A)</text>
        
        {/* Arch C: Oversized / Safe */}
        <circle cx="242" cy="133" r="3" fill="var(--viz-data)" />
        <text x="242" y="125" textAnchor="middle" fontSize="8" fill="var(--viz-data)">Oversized (C)</text>
      </motion.g>

      {/* Connection Lines 2 -> 3 */}
      <motion.path
        d="M 275 90 L 300 90"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 1.5, duration: 0.5 }}
        stroke="var(--color-rule-2)"
        strokeWidth={1}
        fill="none"
      />

      {/* 3. MONTE CARLO RISK ASSESSMENT (CDFs) */}
      <motion.g
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 1.8 }}
      >
        {/* Axes */}
        <polyline points="310,35 310,150 440,150" stroke="var(--color-muted)" strokeWidth={1} fill="none" />
        <text x="310" y="25" fontSize="8" fill="var(--color-muted)">P(IRR &lt; x)</text>
        <text x="440" y="145" textAnchor="end" fontSize="8" fill="var(--color-muted)">15-yr IRR</text>

        {/* Target IRR Line */}
        <line x1="415" y1="35" x2="415" y2="150" stroke="var(--color-muted)" strokeWidth={1} strokeDasharray="2 2" />
        <text x="415" y="25" textAnchor="middle" fontSize="8" fill="var(--color-muted)">Target</text>
      </motion.g>

      {/* CDF Curves showing deterministic collapse */}
      {/* Safe/Oversized Curve - tight distribution */}
      <motion.path
        d="M 380 150 Q 410 145 415 45"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 2.2, duration: 1, ease: "easeOut" }}
        stroke="var(--viz-data)"
        strokeWidth={1.5}
        fill="none"
      />
      <motion.text
        x="375" y="85" fontSize="8" fill="var(--viz-data)"
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 2.6 }}
      >
        Arch C
      </motion.text>

      {/* Risky/Lean Curve - catastrophic tail */}
      <motion.path
        d="M 320 150 Q 350 120 415 45"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 2.6, duration: 1, ease: "easeOut" }}
        stroke="var(--viz-pick)"
        strokeWidth={1.5}
        fill="none"
      />
      <motion.text
        x="320" y="115" fontSize="8" fill="var(--viz-pick)"
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 3.2 }}
      >
        Arch A
      </motion.text>
      <motion.text
        x="320" y="125" fontSize="8" fill="var(--viz-pick)"
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 3.2 }}
      >
        (Risk Tail)
      </motion.text>

      {/* Global Caption */}
      <text x="230" y="195" textAnchor="middle" fontSize="9" fill="var(--color-muted)">
        synthetic weather generation → endogenous NSGA-II sizing → 15-yr risk assessment (CDFs)
      </text>
    </svg>
  );
}

function RiskAwareMPCViz() {
  return (
    <svg role="img" aria-label="Diagram of a UAV path avoiding an uncertain obstacle" viewBox="0 0 480 300" className="h-full w-full">
      {/* grid */}
      <g stroke="var(--color-rule)" strokeWidth={1}>
        {[0, 60, 120, 180, 240].map((y) => (
          <line key={y} x1="0" y1={y + 20} x2="480" y2={y + 20} />
        ))}
      </g>

      {/* uncertain obstacle region */}
      <motion.ellipse
        cx="260"
        cy="135"
        rx="55"
        ry="38"
        fill="color-mix(in oklab, var(--viz-pick) 6%, transparent)"
        stroke="color-mix(in oklab, var(--viz-pick) 40%, transparent)"
        strokeDasharray="4 4"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      />

      <circle
        cx="260"
        cy="135"
        r="12"
        fill="var(--color-paper-2)"
        stroke="var(--viz-pick)"
        strokeWidth={1.8}
      />

      {/* candidate trajectories */}
      {[
        "M45,245 C120,230 175,185 245,155 S350,125 425,80",
        "M45,245 C125,220 180,150 235,125 S330,105 425,80",
        "M45,245 C125,250 180,230 230,205 S330,160 425,80",
      ].map((d, i) => (
        <motion.path
          key={i}
          d={d}
          fill="none"
          stroke="var(--color-rule-2)"
          strokeWidth={1.4}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={drawVariant}
          transition={{ duration: 1, delay: i * 0.15 }}
        />
      ))}

      {/* selected risk-aware trajectory */}
      <motion.path
        d="M45,245 C125,225 175,215 225,185 C270,158 285,195 330,165 S385,110 425,80"
        fill="none"
        stroke="var(--viz-pick)"
        strokeWidth={2.6}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={drawVariant}
        transition={{ duration: 1.3, delay: 0.45 }}
      />

      {/* UAV */}
      <motion.g
        initial={{ opacity: 0, scale: 0.7 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
      >
        <circle cx="45" cy="245" r="6" fill="var(--color-ink)" />
        <line x1="35" y1="239" x2="55" y2="251" stroke="var(--color-ink)" />
        <line x1="55" y1="239" x2="35" y2="251" stroke="var(--color-ink)" />
      </motion.g>

      {/* goal */}
      <circle cx="425" cy="80" r="6" fill="var(--viz-data)" />

      <text
        x="20"
        y="270"
        fontSize="10"
        fill="var(--color-muted)"
      >
        UAV
      </text>

      <text
        x="228"
        y="116"
        fontSize="10"
        fill="var(--viz-pick)"
      >
        uncertain obstacle
      </text>

      <text
        x="390"
        y="68"
        fontSize="10"
        fill="var(--viz-data)"
      >
        goal
      </text>

      <text
        x="115"
        y="292"
        fontSize="9.5"
        fill="var(--color-muted)"
      >
        noisy perception → chance constraint → risk-aware trajectory
      </text>
    </svg>
  );
}

function AdaptiveKFViz() {
  return (
    <svg role="img" aria-label="Plot of Kalman filter estimates around a wall collision" viewBox="0 0 480 300" className="h-full w-full">
      <g stroke="var(--color-rule)" strokeWidth={1}>
        {[0, 60, 120, 180, 240].map((y) => (
          <line key={y} x1="0" y1={y + 20} x2="480" y2={y + 20} />
        ))}
      </g>

      {/* wall */}
      <line
        x1="300"
        y1="45"
        x2="300"
        y2="250"
        stroke="var(--viz-pick)"
        strokeWidth={2}
      />

      {/* true position trajectory */}
      <motion.path
        d="M45,205 C100,195 155,170 215,135 C255,112 285,95 300,100 C320,105 350,165 395,195"
        fill="none"
        stroke="var(--viz-data)"
        strokeWidth={2.2}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={drawVariant}
        transition={{ duration: 1.3 }}
      />

      {/* standard KF lag */}
      <motion.path
        d="M45,205 C105,198 160,175 215,140 C260,112 290,105 305,115 C330,135 350,160 395,180"
        fill="none"
        stroke="var(--color-rule-2)"
        strokeWidth={1.4}
        strokeDasharray="5 4"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={drawVariant}
        transition={{ duration: 1.2, delay: 0.3 }}
      />

      {/* injected uncertainty */}
      <motion.ellipse
        cx="330"
        cy="145"
        rx="42"
        ry="30"
        fill="color-mix(in oklab, var(--viz-pick) 7%, transparent)"
        stroke="var(--viz-pick)"
        strokeDasharray="4 4"
        initial={{ opacity: 0, scale: 0.6 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.8 }}
      />

      {/* observations */}
      {[55, 90, 125, 160, 195, 230, 265, 320, 350, 380].map(
        (x, i) => {
          const y =
            x < 300
              ? 205 - (x - 45) * 0.58 + (i % 2 ? 5 : -4)
              : 100 + (x - 300) * 0.85 + (i % 2 ? 4 : -4);

          return (
            <motion.circle
              key={i}
              cx={x}
              cy={y}
              r="2.5"
              fill="var(--color-ink-2)"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.04 * i }}
            />
          );
        }
      )}

      <circle cx="45" cy="205" r="5" fill="var(--color-ink)" />

      <text
        x="270"
        y="38"
        fontSize="10"
        fill="var(--viz-pick)"
      >
        wall collision
      </text>

      <text
        x="320"
        y="130"
        fontSize="10"
        fill="var(--viz-pick)"
      >
        ↑ velocity
      </text>

      <text
        x="20"
        y="230"
        fontSize="10"
        fill="var(--color-muted)"
      >
        noisy observations
      </text>

      <text
        x="115"
        y="292"
        fontSize="9.5"
        fill="var(--color-muted)"
      >
        innovation spike → χ² detection → targeted velocity uncertainty
      </text>
    </svg>
  );
}

function SINDYRLSViz() {
  const cartX = 245;
  const cartY = 205;
  const pivotX = 245;
  const pivotY = 180;

  return (
    <svg role="img" aria-label="Diagram of a cart-pendulum with plant and controller parameters separated" viewBox="0 0 480 300" className="h-full w-full">
      {/* ground */}
      <line
        x1="55"
        y1="235"
        x2="425"
        y2="235"
        stroke="var(--color-rule-2)"
        strokeWidth={2}
      />

      {/* cart */}
      <motion.g
        initial={{ x: -15 }}
        whileInView={{ x: 15 }}
        viewport={{ once: true }}
        transition={{
          duration: 1.5,
          repeat: 1,
          repeatType: "reverse",
        }}
      >
        <rect
          x="210"
          y="190"
          width="70"
          height="38"
          rx="4"
          fill="var(--color-paper-2)"
          stroke="var(--viz-data)"
          strokeWidth={1.6}
        />

        <circle cx="225" cy="235" r="7" fill="var(--color-paper-2)" stroke="var(--viz-data)" />
        <circle cx="265" cy="235" r="7" fill="var(--color-paper-2)" stroke="var(--viz-data)" />

        {/* pendulum */}
        <line
          x1={pivotX}
          y1={pivotY}
          x2="285"
          y2="100"
          stroke="var(--viz-pick)"
          strokeWidth={3}
        />

        <circle
          cx="285"
          cy="100"
          r="9"
          fill="var(--color-paper-2)"
          stroke="var(--viz-pick)"
          strokeWidth={1.7}
        />
      </motion.g>

      {/* control force */}
      <motion.path
        d="M175,208 L205,208"
        stroke="var(--viz-data)"
        strokeWidth={2}
        markerEnd="url(#sindy-arrow)"
      />

      <text
        x="125"
        y="200"
        fontSize="10"
        fill="var(--viz-data)"
      >
        LQR force
      </text>

      {/* angle */}
      <path
        d="M245,150 A30,30 0 0 1 267,157"
        fill="none"
        stroke="var(--color-muted)"
      />

      <text
        x="270"
        y="158"
        fontSize="10"
        fill="var(--color-muted)"
      >
        θ
      </text>

      {/* discovery concept */}
      <motion.rect
        x="55"
        y="55"
        width="125"
        height="55"
        rx="3"
        fill="var(--color-paper-2)"
        stroke="var(--color-rule-2)"
        initial={{ opacity: 0, y: -8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      />

      <text
        x="72"
        y="78"
        fontSize="10"
        fill="var(--color-ink-2)"
      >
        closed-loop data
      </text>

      <text
        x="72"
        y="96"
        fontSize="9"
        fill="var(--color-muted)"
      >
        plant + controller
      </text>

      <motion.path
        d="M180,82 C215,105 220,125 235,160"
        fill="none"
        stroke="var(--color-muted)"
        strokeWidth={1.2}
        strokeDasharray="4 4"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      />

      <text
        x="310"
        y="70"
        fontSize="10"
        fill="var(--viz-pick)"
      >
        RLS decoupling
      </text>

      <text
        x="310"
        y="87"
        fontSize="9"
        fill="var(--color-muted)"
      >
        friction + LQR gains
      </text>

      <text
        x="115"
        y="292"
        fontSize="9.5"
        fill="var(--color-muted)"
      >
        SINDy discovers structure → RLS separates controller from plant
      </text>
    </svg>
  );
}

function PlutusViz() {
  return (
    <svg role="img" aria-label="Diagram of bid and offer quotes around fair value" viewBox="0 0 480 300" className="h-full w-full">
      {/* probability distribution */}
      <g stroke="var(--color-rule)" strokeWidth={1}>
        {[0, 60, 120, 180, 240].map((y) => (
          <line key={y} x1="0" y1={y + 20} x2="480" y2={y + 20} />
        ))}
      </g>

      <motion.path
        d="M55,220
           C95,218 110,205 130,175
           C150,140 175,105 210,100
           C245,95 265,130 285,165
           C305,198 330,215 365,220"
        fill="none"
        stroke="var(--viz-data)"
        strokeWidth={2.2}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={drawVariant}
        transition={{ duration: 1.2 }}
      />

      {/* fair value */}
      <line
        x1="220"
        y1="75"
        x2="220"
        y2="235"
        stroke="var(--viz-pick)"
        strokeDasharray="5 4"
        strokeWidth={1.5}
      />

      <circle cx="220" cy="100" r="5" fill="var(--viz-pick)" />

      {/* bid */}
      <motion.line
        x1="180"
        y1="245"
        x2="180"
        y2="190"
        stroke="var(--viz-data)"
        strokeWidth={2}
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.7 }}
      />

      {/* offer */}
      <motion.line
        x1="260"
        y1="245"
        x2="260"
        y2="175"
        stroke="var(--viz-pick)"
        strokeWidth={2}
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.85 }}
      />

      {/* inventory */}
      <motion.path
        d="M325,235 C345,220 355,195 350,165"
        fill="none"
        stroke="var(--color-ink-2)"
        strokeWidth={1.5}
        strokeDasharray="4 4"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
      />

      <text
        x="25"
        y="245"
        fontSize="10"
        fill="var(--color-muted)"
      >
        simulated outcomes
      </text>

      <text
        x="187"
        y="65"
        fontSize="10"
        fill="var(--viz-pick)"
      >
        fair value
      </text>

      <text
        x="165"
        y="260"
        fontSize="10"
        fill="var(--viz-data)"
      >
        bid
      </text>

      <text
        x="248"
        y="260"
        fontSize="10"
        fill="var(--viz-pick)"
      >
        offer
      </text>

      <text
        x="315"
        y="150"
        fontSize="10"
        fill="var(--color-ink-2)"
      >
        inventory
      </text>

      <text
        x="110"
        y="292"
        fontSize="9.5"
        fill="var(--color-muted)"
      >
        uncertainty → fair binary price → inventory-skewed quotes
      </text>
    </svg>
  );
}

function QualityCastViz() {
  return (
    <svg role="img" aria-label="Diagram of a casting defect pipeline with human feedback" viewBox="0 0 480 300" className="h-full w-full">
      {/* inspection image */}
      <motion.rect
        x="45"
        y="70"
        width="125"
        height="125"
        rx="4"
        fill="var(--color-paper-2)"
        stroke="var(--color-rule-2)"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
      />

      {/* casting silhouette */}
      <path
        d="M75,170 L75,115 L100,95 L140,100 L150,125 L140,165 Z"
        fill="none"
        stroke="var(--color-ink-2)"
        strokeWidth={2}
      />

      {/* defect */}
      <motion.circle
        cx="120"
        cy="135"
        r="10"
        fill="color-mix(in oklab, var(--viz-pick) 9%, transparent)"
        stroke="var(--viz-pick)"
        strokeWidth={1.5}
        initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6 }}
      />

      {/* arrow */}
      <line
        x1="175"
        y1="132"
        x2="215"
        y2="132"
        stroke="var(--color-muted)"
        strokeWidth={1.5}
      />

      {/* classifier */}
      <motion.rect
        x="220"
        y="75"
        width="110"
        height="110"
        rx="4"
        fill="var(--color-paper-2)"
        stroke="var(--viz-data)"
        strokeWidth={1.5}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
      />

      <text
        x="275"
        y="110"
        textAnchor="middle"
        fontSize="11"
        fill="var(--viz-data)"
      >
        CV MODEL
      </text>

      <text
        x="275"
        y="132"
        textAnchor="middle"
        fontSize="10"
        fill="var(--color-ink-2)"
      >
        defect score
      </text>

      <text
        x="275"
        y="153"
        textAnchor="middle"
        fontSize="11"
        fill="var(--viz-pick)"
      >
        REJECT
      </text>

      {/* result */}
      <line
        x1="330"
        y1="132"
        x2="370"
        y2="132"
        stroke="var(--color-muted)"
        strokeWidth={1.5}
      />

      <motion.rect
        x="375"
        y="85"
        width="65"
        height="90"
        rx="4"
        fill="var(--color-paper-2)"
        stroke="var(--viz-pick)"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.8 }}
      />

      <text
        x="407"
        y="115"
        textAnchor="middle"
        fontSize="10"
        fill="var(--viz-pick)"
      >
        HUMAN
      </text>

      <text
        x="407"
        y="135"
        textAnchor="middle"
        fontSize="9"
        fill="var(--color-muted)"
      >
        feedback
      </text>

      <text
        x="407"
        y="154"
        textAnchor="middle"
        fontSize="9"
        fill="var(--color-muted)"
      >
        ↻ retrain
      </text>

      {/* feedback loop */}
      <motion.path
        d="M405,180 C405,235 275,245 275,190"
        fill="none"
        stroke="var(--color-rule-2)"
        strokeWidth={1.2}
        strokeDasharray="4 4"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 1 }}
      />

      <text
        x="60"
        y="220"
        fontSize="10"
        fill="var(--color-muted)"
      >
        casting inspection image
      </text>

      <text
        x="95"
        y="292"
        fontSize="9.5"
        fill="var(--color-muted)"
      >
        defect → model decision → human feedback → reproducible retraining
      </text>
    </svg>
  );
}

const VISUALS: Record<string, () => JSX.Element> = {
  "flow-latent-mpc": FlowLatentMPCViz,
  "llm-scene-planner": SceneGraphViz,
  "thesis-tail-risk": StochasticControlViz,
  "hres-optimization": HRESViz,
  "risk-aware-stochastic-mpc": RiskAwareMPCViz,
  "adaptive-kalman-rls": AdaptiveKFViz,
  "sindy-rls-cart-pendulum": SINDYRLSViz,
  "plutus-market-maker": PlutusViz,
  "qualitycast-mlops": QualityCastViz
};

export default function ProjectVisual({ slug }: { slug: string }) {
  const Viz = VISUALS[slug];
  if (!Viz) return null;
  return (
    <div className="flex h-full w-full items-center justify-center">
      <Viz />
    </div>
  );
}
