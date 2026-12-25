"use client";

import { useState, useEffect } from "react";

const images = [
  "/suas1.jpeg",
  "/suas2.jpeg",
  "/suas3.jpeg",
];

export default function SuasSection() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing || held) return;
    const timer = setInterval(() => setIndex((prev) => (prev + 1) % images.length), 4500);
    return () => clearInterval(timer);
  }, [playing, held]);

  return (
    <>
      <div className="split">
        <div className="stack">
          <h2>SUAS IITM (Aerial Robotics)</h2>
          <p className="muted">IIT Madras, founded February 2024</p>
          <p>
            In February 2024, I co-founded IIT Madras’s first international aerial robotics team. We scaled from four founders to an internationally ranked autonomous aviation team in under a year, building full-stack UAVs designed to navigate, perceive, and deliver payloads in adversarial environments.
          </p>
          <a href="https://www.suasiitm.com/" target="_blank" rel="noopener noreferrer" className="btn btn--primary">Visit the team website</a>
        </div>

        <div
          onMouseEnter={() => setHeld(true)}
          onMouseLeave={() => setHeld(false)}
          onFocus={() => setHeld(true)}
          onBlur={() => setHeld(false)}
        >
          <div className="shots">
            {images.map((src, i) => (
              <img key={src} src={src} alt="SUAS IITM team" data-on={i === index} aria-hidden={i !== index} />
            ))}
          </div>
          <div className="shots__bar">
            {images.map((src, i) => (
              <button key={src} type="button" aria-pressed={i === index} aria-label={`Go to slide ${i + 1}`} onClick={() => setIndex(i)}>
                {i + 1}
              </button>
            ))}
            <button type="button" onClick={() => setPlaying((v) => !v)}>{playing ? "Pause" : "Play"}</button>
          </div>
        </div>
      </div>

      <div className="pair section">
        <div>
          <h3>Falcon UAV (SUAS 2026)</h3>
          <p style={{ marginTop: "var(--space-md)" }}>
            Migrated to a robust <strong>ROS 2 architecture</strong> for the Storm Response mission in Tulsa, Oklahoma. Armed with proof-of-flight-qualified hardware and an aggressively optimized autonomy pipeline, we secured top global rankings and a cash prize.
          </p>
          <dl className="facts">
            <div><dt>1st Globally</dt><dd>Technical Design</dd></div>
            <div><dt>1st Globally</dt><dd>Team Website</dd></div>
            <div><dt>$1,250 Prize</dt><dd>Combined Award</dd></div>
            <div><dt>ROS 2 Stack</dt><dd>Storm Response Mission</dd></div>
          </dl>
        </div>

        <div>
          <h3>Shadow UAV (SUAS 2025)</h3>
          <p style={{ marginTop: "var(--space-md)" }}>
            Engineered a folding carbon-fiber X-quadcopter running a <strong>ROS 1 autonomy stack</strong>. Integrated real-time aerial mapping, object detection, and a winch-based payload delivery mechanism. The architecture allowed the full system to be assembled from a transport case to flight-ready in under 2.5 minutes.
          </p>
          <dl className="facts">
            <div><dt>8th Globally</dt><dd>Technical Design</dd></div>
            <div><dt>23rd Overall</dt><dd>70+ Int’l Teams</dd></div>
            <div><dt>29:33 Flight</dt><dd>Flawless, Zero Crashes</dd></div>
            <div><dt>1st Attempt</dt><dd>Safety Clearance</dd></div>
          </dl>
        </div>
      </div>
    </>
  );
}
