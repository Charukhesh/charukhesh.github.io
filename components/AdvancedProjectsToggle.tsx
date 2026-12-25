"use client";

import { useState } from "react";
import AdvancedItem from "./AdvancedItem";
import { Project } from "../data/projects";

export default function AdvancedProjectsToggle({ projects }: { projects: Project[] }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const INITIAL_COUNT = 3;

  const visibleProjects = isExpanded ? projects : projects.slice(0, INITIAL_COUNT);
  const hiddenCount = projects.length - INITIAL_COUNT;

  return (
    <div>
      {visibleProjects.map((project) => (
        <AdvancedItem key={project.slug} project={project} />
      ))}
      {projects.length > INITIAL_COUNT && (
        <button type="button" className="btn btn--line" aria-expanded={isExpanded} onClick={() => setIsExpanded(!isExpanded)}>
          {isExpanded ? "Show fewer projects" : `Show ${hiddenCount} more projects`}
        </button>
      )}
    </div>
  );
}
