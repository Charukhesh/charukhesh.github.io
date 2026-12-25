"use client";

import Link from "next/link";
import RobotStage from "./RobotStage";
import ScrollStory from "./ScrollStory";

const CHAPTERS = [
  {
    title: "What it sees",
    text: "At NUS I built 3D scene graphs from depth scans, so a language model can tell what is on top of what and plan a long task. It ran in the RoboCasa simulator.",
    href: "/projects/llm-scene-planner",
    link: "Scene-graph planner"
  },
  {
    title: "How it picks a move",
    text: "At Purdue I worked on a planner that suggests 16 trajectories, uses a V‑JEPA world model to predict where each one ends up, runs the closest one for a short stretch and plans again. Tested on Robomimic tasks.",
    href: "/projects/flow-latent-mpc",
    link: "Flow-Latent MPC"
  },
  {
    title: "How it stays clear",
    text: "A planner should keep further away when it is less sure where an obstacle is. I tried this on drones: in simulated corridors it finished about 12% sooner than a cautious baseline, with 20% less control effort.",
    href: "/projects/risk-aware-stochastic-mpc",
    link: "Risk-aware MPC"
  },
  {
    title: "After a knock",
    text: "A standard Kalman filter struggles when something hits the system. Mine notices the surprise in the measurements and trusts its own velocity estimate less for a moment. I tested it on a mass hitting a wall.",
    href: "/projects/adaptive-kalman-rls",
    link: "Adaptive Kalman filter"
  }
];

const LABELS = [
  "A robot arm",
  "The arm looking over a cup, a block and a plate linked in a graph",
  "The arm with sixteen candidate paths to a goal, one of them chosen",
  "The arm moving around an obstacle while keeping a margin",
  "The arm being nudged by a ball and settling again"
];

const STEPS = [
  {
    key: "intro",
    hero: true,
    content: (
      <>
        <img className="portrait" src="/portrait.webp" alt="Charukhesh" width={840} height={831} />
        <h1>Hi, I’m Charukhesh</h1>
        <p>I work on how robots decide what to do next.</p>
        <p>
          My background is a dual degree at IIT Madras: a bachelor’s in aerospace engineering and a master’s in AI and
          data science.
        </p>
      </>
    )
  },
  ...CHAPTERS.map((item) => ({
    key: item.title,
    content: (
      <>
        <h2>{item.title}</h2>
        <p>{item.text}</p>
        <Link href={item.href} className="more">
          {item.link}
        </Link>
      </>
    )
  }))
];

export default function Story() {
  return <ScrollStory name="What I work on" Stage={RobotStage} labels={LABELS} steps={STEPS} />;
}
