const PAPERS = [
  { who: "LeCun, 2022", title: "A Path Towards Autonomous Machine Intelligence", url: "https://openreview.net/forum?id=BZ5a1r-kVsf" },
  { who: "Assran et al., 2023", title: "Self-Supervised Learning from Images with a Joint-Embedding Predictive Architecture (I‑JEPA)", url: "https://arxiv.org/abs/2301.08243" },
  { who: "Bardes et al., 2024", title: "Revisiting Feature Prediction for Learning Visual Representations from Video (V‑JEPA)", url: "https://arxiv.org/abs/2404.08471" },
  { who: "Zhou, Pan, LeCun and Pinto, 2024", title: "DINO-WM: World Models on Pre-trained Visual Features enable Zero-shot Planning", url: "https://arxiv.org/abs/2411.04983" },
  { who: "Assran et al., 2025", title: "V‑JEPA 2: Self-Supervised Video Models Enable Understanding, Prediction and Planning", url: "https://arxiv.org/abs/2506.09985" },
  { who: "Balestriero and LeCun, 2025", title: "LeJEPA: Provable and Scalable Self-Supervised Learning Without the Heuristics", url: "https://arxiv.org/abs/2511.08544" },
  { who: "Maes et al., 2026", title: "LeWorldModel: Stable End-to-End Joint-Embedding Predictive Architecture from Pixels", url: "https://arxiv.org/abs/2603.19312" }
];

// feature bars: the heights the predictor is trying to reach
const FEATURES = [26, 40, 18, 34, 12];
const NOW = [20, 30, 34, 16, 24];
const LEAVES = [
  [18, 16], [30, 24], [22, 34], [104, 14], [116, 27], [96, 30]
];

function Scene({ x, blockX, label }: { x: number; blockX: number; label: string }) {
  return (
    <g transform={`translate(${x} 8)`}>
      <rect className="jepa__card" width="132" height="88" rx="12" />
      {LEAVES.map(([cx, cy], i) => (
        <circle key={i} className="jepa__leaf" cx={cx} cy={cy} r="2.6" style={{ animationDelay: `${i * -0.7}s` }} />
      ))}
      <line className="jepa__table" x1="14" y1="68" x2="118" y2="68" />
      <rect className="jepa__block" x={blockX} y="48" width="20" height="20" rx="4" />
      <text x="66" y="106">{label}</text>
    </g>
  );
}

function Bars({ x, y, heights, className }: { x: number; y: number; heights: number[]; className: string }) {
  return (
    <g>
      {heights.map((h, i) => (
        <rect
          key={i}
          className={className}
          x={x + i * 17 - 39}
          y={y - h}
          width="10"
          height={h}
          rx="3"
          style={className === "jepa__guess" ? ({ "--from": NOW[i] / h } as React.CSSProperties) : undefined}
        />
      ))}
    </g>
  );
}

/** My own drawing of the joint-embedding predictive idea; the papers are cited under it. */
function Diagram() {
  return (
    <svg
      className="jepa"
      viewBox="0 0 360 372"
      role="img"
      aria-label="Two moments of a scene are each turned into features. A predictor takes the first features and an action, and tries to match the features of the next moment."
    >
      <Scene x={24} blockX={34} label="now" />
      <Scene x={204} blockX={74} label="next" />

      <path className="jepa__wire" d="M90 120v14M270 120v14" />
      <rect className="jepa__box" x="42" y="134" width="96" height="30" rx="15" />
      <text x="90" y="154">encoder</text>
      <rect className="jepa__box" x="222" y="134" width="96" height="30" rx="15" />
      <text x="270" y="154">encoder</text>

      <path className="jepa__wire" d="M90 164v14M270 164v14" />
      <Bars x={90} y={220} heights={NOW} className="jepa__bar" />
      <path className="jepa__wire" d="M90 222v16M270 164v128" />

      <rect className="jepa__box jepa__box--blue" x="34" y="238" width="112" height="30" rx="15" />
      <text x="90" y="258">predictor</text>
      <text x="184" y="258" className="jepa__action">+ action</text>
      <path className="jepa__wire" d="M158 253h-10M90 268v18" />

      <Bars x={90} y={332} heights={FEATURES} className="jepa__guess" />
      <Bars x={270} y={332} heights={FEATURES} className="jepa__bar" />
      <path className="jepa__match" d="M142 314h76" />
      <text x="180" y="305">match</text>
      <text x="90" y="356">predicted</text>
      <text x="270" y="356">what happened</text>
    </svg>
  );
}

export default function WorldModels() {
  return (
    <section className="wrap section lower" aria-labelledby="world-title">
      <h2 id="world-title">World models</h2>
      <p className="statement">
        Right now I’m trying to connect learned models, like world models and scene graphs, with classical control and
        estimation, instead of treating them as separate toolkits.
      </p>

      <div className="world">
        <div>
          <p>
            A world model predicts what happens next, including what happens if the robot does something. That lets a
            robot try an action in its head before it moves.
          </p>
          <p>
            I really admire Yann LeCun’s work here. His joint-embedding (JEPA) models predict learned features instead of
            every pixel, so they can leave out detail that can’t be predicted and keep what matters.
          </p>
          <h3>What I’d like to see</h3>
          <p>
            I would like the scaling laws not to be true, so that bigger models and more data aren’t the only way forward.
            I want learned world models that understand what is going on from a good view or a bad one, and I want to see
            how far they can take over.
          </p>
        </div>
        <figure>
          <Diagram />
          <figcaption>
            My sketch of the idea: predict the features of what comes next, not its pixels. The flickering dots stand for
            detail nobody needs to predict. After LeCun (2022) and Assran et al. (2023, 2025).
          </figcaption>
        </figure>
      </div>

      <h3 className="papers__title">Papers</h3>
      <ul className="papers">
        {PAPERS.map((paper) => (
          <li key={paper.url}>
            <a href={paper.url} target="_blank" rel="noopener noreferrer">
              {paper.title}
            </a>
            <span>{paper.who}</span>
          </li>
        ))}
      </ul>
      <a className="more" href="http://yann.lecun.com/" target="_blank" rel="noopener noreferrer">
        All of Yann LeCun’s work
      </a>
    </section>
  );
}
