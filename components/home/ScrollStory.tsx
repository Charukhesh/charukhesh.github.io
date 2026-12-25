"use client";

import { useEffect, useRef, useState, type ComponentType, type ReactNode } from "react";

interface Props {
  Stage: ComponentType<{ chapter: number; paused?: boolean; label: string }>;
  /** one per step: what the picture shows */
  labels: string[];
  /** the text that scrolls over the picture, one block per step */
  steps: { key: string; hero?: boolean; content: ReactNode }[];
  name: string;
}

/** A picture that stays on screen while its chapters scroll past. */
export default function ScrollStory({ Stage, labels, steps, name }: Props) {
  const [chapter, setChapter] = useState(0);
  const [paused, setPaused] = useState(false);
  const stepsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // the chapter crossing the middle of the screen is the one being read
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setChapter(Number((entry.target as HTMLElement).dataset.step));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    stepsRef.current?.querySelectorAll("[data-step]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="story" aria-label={name}>
      <div className="story__stage">
        <Stage chapter={chapter} paused={paused} label={labels[chapter]} />
        <button type="button" className="story__pause" aria-pressed={paused} onClick={() => setPaused((v) => !v)}>
          {paused ? "Play" : "Pause"}
        </button>
      </div>

      <div className="story__steps" ref={stepsRef}>
        {steps.map((step, i) => (
          <article className={step.hero ? "step step--hero" : "step"} data-step={i} key={step.key}>
            <div className="wrap">
              <div className="step__text">{step.content}</div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
