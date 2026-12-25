"use client";

import DroneStage from "./DroneStage";
import ScrollStory from "./ScrollStory";

const LABELS = [
  "A quadcopter taking off from its pad",
  "The quadcopter mapping a field, finding a target and lowering a payload onto it",
  "The quadcopter landing back on its pad"
];

const STEPS = [
  {
    key: "team",
    content: (
      <>
        <h2>Starting a drone team</h2>
        <p>
          In February 2024 I co-founded SUAS IITM, IIT Madras’s first international aerial robotics team. We began as four
          people, and I led the autonomy work.
        </p>
      </>
    )
  },
  {
    key: "mission",
    content: (
      <>
        <h2>What it flies</h2>
        <p>
          Our aircraft fold into a transport case. On their own they map the ground, find targets and lower a payload on a
          winch. For 2026 we moved the autonomy from ROS 1 to ROS 2.
        </p>
      </>
    )
  },
  {
    key: "results",
    content: (
      <>
        <h2>How we did</h2>
        <dl className="results">
          <dt>SUAS 2026, Tulsa</dt>
          <dd>1st in the world in Technical Design and in Team Website, with a $1,250 prize.</dd>
          <dt>SUAS 2025, Maryland</dt>
          <dd>
            23rd of 70+ teams overall on our first try, 8th in Technical Design, and 29:33 of autonomous flight with no
            crashes.
          </dd>
        </dl>
        <a className="more" href="https://www.suasiitm.com/" target="_blank" rel="noopener noreferrer">
          Team website
        </a>
      </>
    )
  }
];

export default function DroneStory() {
  return <ScrollStory name="SUAS IITM, our drone team" Stage={DroneStage} labels={LABELS} steps={STEPS} />;
}
