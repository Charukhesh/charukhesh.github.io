export type ProjectCategory =
  | "Robotics"
  | "Robot Learning"
  | "LLM/NLP"
  | "Control"
  | "State Estimation"
  | "Finance"
  | "MLOps"
  | "Computer Vision"
  | "Aerospace"
  | "Optimization"
  | "System Identification";

export type ProjectType = "Research" | "Professional" | "Course" | "Personal";

export type ProjectStatus =
  | "active"
  | "completed"
  | "validated"
  | "industry"
  | "research";

export interface RepoLink {
  /** Set only when the public repository has been verified to exist. */
  url: string | null;
  /** Human-readable note shown when url is null. */
  note?: string;
}

export interface Project {
  slug: string;
  title: string;
  institution: string;
  advisor?: string;
  year?: string;
  category: ProjectCategory[];
  type: ProjectType;
  status: ProjectStatus;
  featured: boolean;
  summary: string;
  methods: string[];
  result: string;
  repo: RepoLink;
  hasCaseStudy: boolean;
  image?: string;
}


// ---------------------------------------------------------------------------
// FLAGSHIP — dedicated case studies live in /content/case-studies/{slug}.mdx
// ---------------------------------------------------------------------------
export const flagshipProjects: Project[] = [
  {
    slug: "flow-latent-mpc",
    title: "Flow-Latent MPC for Fast, Precise Robotic Manipulation",
    institution:
      "Purdue SURF Intern",
    advisor: "Prof. Aniket B",
    category: ["Robotics", "Robot Learning"],
    type: "Research",
    status: "validated",
    featured: true,
    summary: "A planner for robot arms. A flow-matching model proposes trajectories, and a V‑JEPA world model checks each one against the goal in its latent space instead of pixel by pixel.",
    methods: [
      "Flow Matching action generation",
      "V-JEPA latent world model",
      "Flow-Latent MPC",
      "short-horizon rollouts"
    ],
    result: "At every step it scores 16 candidate 7D trajectories and replans over short horizons to limit drift. Validated on Robomimic tasks.",
    repo: {
      url: "https://github.com/Charukhesh/flow-latentWM-mpc.git"
    },
    hasCaseStudy: true
  },

  {
    slug: "llm-scene-planner",
    title: "LLM Planner over 3D Scene Graphs for Long-Horizon Manipulation",
    institution:
      "National University of Singapore IRIS Intern",
    advisor: "Prof. Guillaume A S",
    category: ["Robotics", "LLM/NLP"],
    type: "Research",
    status: "validated",
    featured: true,
    summary: "A planner that follows long instructions. It builds 3D scene graphs from ground-truth depth scans and lets a language model plan over them. I converted the MobiPi framework to run inside RoboCasa.",
    methods: [
      "LLM-based hierarchical task planning",
      "3D scene graph construction from depth scans",
      "RoboCasa simulation",
      "MobiPi conversion"
    ],
    result: "It turns instructions into consistent multi-step plans and carries them out in simulation.",
    repo: {
      url: "https://github.com/Charukhesh/Hierarchical_SGPlanner.git"
    },
    hasCaseStudy: true
  },

  {
    slug: "thesis-tail-risk",
    title:
      "Dynamic Tail-Risk Hedging & Stochastic Control for Non-Stationary Energy Systems",
    institution: "IIT Madras, master’s thesis (ongoing)",
    advisor: "Prof. Raghunathan Rengaswamy",
    category: ["Control", "State Estimation", "Finance"],
    type: "Research",
    status: "active",
    featured: true,
    summary: "My master’s thesis, on controlling energy systems whose risk keeps changing. It brings together CVaR, model predictive control and state estimation.",
    methods: [
      "CVaR-constrained MPC",
      "adaptive state-space models",
      "sequential Bayesian inference over latent risk states"
    ],
    result: "Still in progress. Forecasts and parameters are updated with sequential Bayesian inference.",
    repo: {
      url: null,
      note: "Ongoing Master's thesis"
    },
    hasCaseStudy: true
  },

  {
    slug: "hres-optimization",
    title: "Endogenous Multi-Objective Optimization and Risk Assessment of HRES",
    institution: "IIT Madras, with Hero Future Energies",
    advisor: "Prof. Raghunathan Rengaswamy",
    category: ["Optimization", "Finance"],
    type: "Research",
    status: "industry",
    featured: true,
    summary: "Sizing solar, wind and battery systems with the IRR, contract penalties and battery wear inside the optimization, then stress testing the designs on simulated weather.",
    methods: [
      "Endogenous NSGA-II Sizing",
      "Delta-Distribution GMM",
      "Conditional Probabilistic Clustering",
      "15-year Monte Carlo Simulation",
      "Kullback-Leibler Convergence"
    ],
    result: "Sizing on deterministic numbers alone can look efficient and still lose money. The risk analysis puts a value on spare generation.",
    repo: {
      url: null,
      note: "Research collaboration (Proprietary)"
    },
    hasCaseStudy: true
  },

  {
    slug: "risk-aware-stochastic-mpc",
    title: "Risk-Aware MPC for UAV Motion Planning",
    institution: "IIT Madras",
    advisor: "Prof. Guruprasad K R",
    category: ["Control", "Aerospace", "Robotics"],
    type: "Personal",
    status: "validated",
    featured: true,
    summary: "A navigation stack for drones: local perception, an occupancy grid, A* for the global path and nonlinear MPC, with chance constraints for uncertain obstacle detections.",
    methods: [
      "Occupancy-grid perception",
      "A* global path planning",
      "Nonlinear MPC",
      "Gaussian perception uncertainty",
      "Probabilistic chance constraints",
      "Risk-aware trajectory optimization"
    ],
    result: "In simulated corridors with direction-dependent sensor noise, it finished about 12% sooner with 20% less control effort than a conservatively tuned deterministic baseline.",
    repo: {
      url: "https://github.com/Charukhesh/UAVMotionPlanning_MPC"
    },
    hasCaseStudy: true
  },

  {
    slug: "adaptive-kalman-rls",
    title: "An Adaptive Kalman Filter Integrating RLS-Inspired and Physics-Informed Methods",
    institution: "IIT Madras",
    advisor: "Prof. Srikrishna B",
    category: ["State Estimation", "Control"],
    type: "Personal",
    status: "validated",
    featured: true,
    summary: "I looked at how Kalman filters fail when the model is wrong, comparing a standard filter and an RLS-style adaptive one with a physics-informed one for sudden impacts.",
    methods: [
      "Standard Kalman Filter",
      "RLS-inspired forgetting factor",
      "Innovation-based adaptation",
      "Chi-squared hypothesis testing",
      "Physics-informed covariance injection",
      "State-selective uncertainty modeling"
    ],
    result: "The physics-informed filter detects the collision, raises uncertainty only on velocity, and recovers much faster with less overshoot.",
    repo: {
      url: "https://github.com/Charukhesh/AdaptiveKF_RLS"
    },
    hasCaseStudy: true
  },

  {
    slug: "sindy-rls-cart-pendulum",
    title: "SINDy-RLS: Data-Driven Discovery under Feedback Control",
    institution: "IIT Madras",
    advisor: "Prof. Aniket K",
    category: ["State Estimation", "Control", "System Identification"],
    type: "Personal",
    status: "validated",
    featured: true,
    summary: "If you learn a model from data collected under feedback control, the controller gets mixed into the physics. I separate the two using implicit SINDy and Recursive Least Squares.",
    methods: [
      "SINDy-PI",
      "Two-pass STLSQ",
      "Implicit sparse identification",
      "LQR-controlled cart-pendulum",
      "Recursive Least Squares",
      "Plant-controller parameter decoupling"
    ],
    result: "Controller gains reach their true values within seconds with under 4% error, and the model correctly predicts the uncontrolled chaotic pendulum.",
    repo: {
      url: "https://github.com/Charukhesh/CartPendulum_SINDyC"
    },
    hasCaseStudy: true
  },

  {
    slug: "plutus-market-maker",
    title: "Plutus: Algorithmic Market Maker for Binary Options",
    institution: "Akuna Capital 2026 Quantitative Trading Challenge",
    category: ["Finance", "Optimization"],
    type: "Personal",
    status: "validated",
    featured: true,
    summary: "A market maker for binary event contracts, with Monte Carlo pricing, filtering of risky fill-or-kill orders and quotes that account for inventory.",
    methods: [
      "Statistical parameter inference",
      "Monte Carlo option pricing",
      "RFQ / FOK execution",
      "Kelly-inspired risk filtering",
      "Inventory-aware quote skew",
      "Capital-aware position sizing"
    ],
    result: "It got through all 20 adversarial simulation stages without going bankrupt.",
    repo: {
      url: "https://github.com/Charukhesh/plutus-market-maker.git"
    },
    hasCaseStudy: true
  },

  {
    slug: "qualitycast-mlops",
    title: "QualityCast: Casting-Defect Detection with MLOps",
    institution: "IIT Madras",
    advisor: "Prof. Sudarsan S",
    category: ["MLOps", "Computer Vision"],
    type: "Course",
    status: "industry",
    featured: true,
    summary: "A system that spots casting defects in real time, with the pipeline around it: training, versioning, serving, monitoring and retraining from operator feedback.",
    methods: [
      "PyTorch",
      "Apache Airflow",
      "DVC",
      "MLflow",
      "FastAPI",
      "Docker / Docker Compose",
      "Prometheus / Grafana",
      "Human-in-the-loop retraining"
    ],
    result: "It runs reproducibly with Pytest validation checks and covers everything from data validation to retraining.",
    repo: {
      url: "https://github.com/Charukhesh/QualityCast-MLOPs.git"
    },
    hasCaseStudy: true
  }
];

// ADVANCED ENGINEERING — compact projects without dedicated case studies
export const advancedProjects: Project[] = [
  // --- DEFAULT VISIBLE (TOP 3) ---
  {
    slug: "shrinkage-hrp-portfolio",
    title: "Portfolio optimization with shrinkage and HRP",
    institution: "Course project, Data Science and AI in Finance",
    category: ["Finance", "Optimization"],
    type: "Course",
    status: "completed",
    featured: false,
    summary: "I combined Ledoit-Wolf shrinkage with Hierarchical Risk Parity so that noisy covariance estimates do less damage.",
    methods: [
      "Ledoit-Wolf covariance shrinkage",
      "Hierarchical Risk Parity",
      "Bootstrap resampling"
    ],
    result: "It was more stable out of sample and traded less than standard Markowitz optimization.",
    repo: {
      url: "https://github.com/Charukhesh/shrinkage-hrp-portfolio.git"
    },
    hasCaseStudy: false
  },

  {
    slug: "transformer-from-scratch",
    title: "A Transformer from scratch, German to English",
    institution: "Course project, Deep Learning",
    advisor: "Prof. Ganapathy S",
    category: ["LLM/NLP"],
    type: "Course",
    status: "completed",
    featured: false,
    summary: "I wrote the Attention Is All You Need architecture in plain PyTorch, including 8-head causal and cross attention, sinusoidal position encodings and a WordPiece tokenizer.",
    methods: ["PyTorch", "Multi-Head Attention", "WordPiece Tokenizer"],
    result: "A small 256-dimensional encoder-decoder that converged steadily on German to English translation.",
    repo: {
      url: "https://github.com/Charukhesh/pure-pytorch-transformer-nmt.git"
    },
    hasCaseStudy: false
  },

  {
    slug: "smc-landing",
    title: "Sliding-mode guidance for precision landing",
    institution: "Independent work and coursework",
    category: ["Control", "Aerospace"],
    type: "Personal",
    status: "completed",
    featured: false,
    summary: "A sliding-mode guidance law for powered descent onto a planet, with hard limits on how much thrust the engine can give.",
    methods: ["Sliding-Mode Control", "Nonlinear Dynamics", "MATLAB"],
    result: "In MATLAB simulation it landed precisely, with zero terminal velocity and no steady-state altitude error.",
    repo: {
      url: "https://github.com/Charukhesh/SMC_Landing"
    },
    hasCaseStudy: false
  },

  // --- HIDDEN BEHIND DROPDOWN ---
  {
    slug: "unified-multitask-vision",
    title: "One network for recognition, localization and segmentation",
    institution: "Course project, Deep Learning",
    advisor: "Prof. Ganapathy S",
    category: ["Computer Vision"],
    type: "Course",
    status: "completed",
    featured: false,
    summary: "One shared VGG16 encoder with separate heads for 37-class recognition, bounding boxes and U-Net style segmentation.",
    methods: ["PyTorch", "VGG16", "U-Net", "IoU/Dice loss"],
    result: "Trained with a joint loss (cross-entropy, MSE and IoU/Dice), so one network does all three jobs.",
    repo: {
      url: "https://github.com/Charukhesh/multitask-vision-pipeline.git"
    },
    hasCaseStudy: false
  },

  {
    slug: "embedding-quality-moe",
    title: "Predicting response quality from embeddings",
    institution: "Course project, Data Analytics Laboratory",
    advisor: "Prof. Sudarsan S",
    category: ["MLOps"],
    type: "Course",
    status: "completed",
    featured: false,
    summary: "Predicting a response quality metric from embeddings, with negative samples made using cosine similarity thresholds.",
    methods: ["LightGBM", "Mixture-of-Experts", "Embeddings"],
    result: "A calibrated, gated mixture of LightGBM regressors did better than a single global model.",
    repo: {
      url: "https://github.com/Charukhesh/MetricLearning"
    },
    hasCaseStudy: false
  },

  {
    slug: "multimodal-return-forecasting",
    title: "Return forecasting and portfolio management",
    institution: "Course project, Data Science and AI in Finance",
    category: ["Finance"],
    type: "Course",
    status: "completed",
    featured: false,
    summary: "A trading strategy that uses price momentum, macroeconomic indicators and news sentiment from FinBERT.",
    methods: [
      "OHLCV features",
      "Macroeconomic signals",
      "FinBERT sentiment",
      "Walk-forward backtesting"
    ],
    result: "I tested it walk-forward to keep look-ahead bias and data leakage out.",
    repo: {
      url: "https://github.com/Charukhesh/multimodal-return-forecasting.git"
    },
    hasCaseStudy: false
  },

  {
    slug: "ensemble-learning",
    title: "Predicting bike share demand",
    institution: "Course and independent work",
    category: ["Finance"],
    type: "Personal",
    status: "completed",
    featured: false,
    summary: "Predicting bike share demand, which is very seasonal, with Random Forest, Gradient Boosting and XGBoost.",
    methods: ["Ensemble Learning", "XGBoost", "Python"],
    result: "The models picked up time and weather effects and beat linear baselines on cross-validated RMSE.",
    repo: {
      url: "https://github.com/Charukhesh/EnsembleLearning.git"
    },
    hasCaseStudy: false
  },

  {
    slug: "roc-prc-analysis",
    title: "Landsat classification, ROC and PR analysis",
    institution: "Course and independent work",
    category: ["Computer Vision"],
    type: "Personal",
    status: "completed",
    featured: false,
    summary: "Binary classification on Landsat imagery, looking at how the decision threshold changes the ROC and precision-recall curves.",
    methods: ["ROC curves", "Precision-Recall curves", "Threshold analysis"],
    result: "It shows the trade-offs on imbalanced data, where accuracy alone is misleading.",
    repo: {
      url: "https://github.com/Charukhesh/ROC_PRC_Analysis.git"
    },
    hasCaseStudy: false
  },

  {
    slug: "manifold-learning",
    title: "Manifold Learning on Yeast Gene Expression",
    institution: "Course and independent work",
    category: ["Computer Vision"],
    type: "Personal",
    status: "completed",
    featured: false,
    summary: "PCA, t-SNE, ISOMAP and LLE on yeast gene expression data.",
    methods: ["Manifold Learning", "Dimensionality Reduction", "Python"],
    result: "The low-dimensional maps showed local clusters of functionally related genes.",
    repo: {
      url: "https://github.com/Charukhesh/ManifoldLearning.git"
    },
    hasCaseStudy: false
  },

  {
    slug: "gmm-based-sampling",
    title: "GMM-Based Synthetic Sampling for Fraud Detection",
    institution: "Course and independent work",
    category: ["Optimization"],
    type: "Personal",
    status: "completed",
    featured: false,
    summary: "Fraud data has very few fraud cases, so I fitted Gaussian mixtures to them with EM.",
    methods: ["Gaussian Mixture Models", "Probabilistic Sampling", "Python"],
    result: "Sampling from those mixtures gave statistically consistent synthetic cases that steadied the classifier’s decision boundary.",
    repo: {
      url: "https://github.com/Charukhesh/GMMbasedSampling.git"
    },
    hasCaseStudy: false
  },

  {
    slug: "data-driven-mor",
    title: "Data-Driven Model Order Reduction for Dynamic Systems",
    institution: "Course and independent work",
    category: ["Control", "System Identification", "Optimization"],
    type: "Personal",
    status: "completed",
    featured: false,
    summary: "Reducing large dynamic systems to small models using subspace identification and Proper Orthogonal Decomposition.",
    methods: [
      "Data-driven model reduction",
      "Dynamic-system identification",
      "Proper Orthogonal Decomposition"
    ],
    result: "The small models kept the main transient and frequency behavior and were much cheaper to simulate.",
    repo: {
      url: "https://github.com/Charukhesh/DataDrivenMORs.git"
    },
    hasCaseStudy: false
  }
];

// ---------------------------------------------------------------------------
// ALL PROJECTS
// ---------------------------------------------------------------------------
export const allProjects = [...flagshipProjects, ...advancedProjects];

export function getProjectBySlug(slug: string): Project | undefined {
  return allProjects.find((p) => p.slug === slug);
}