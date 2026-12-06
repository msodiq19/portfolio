"use client";

import { useEffect, useState } from "react";

const FILTERS = ["All", "Featured", "Enterprise", "Web App"];

/*
  The project cards are rendered on the server with data attributes. This
  component only owns the selected filter and toggles card visibility, so the
  card markup and project data never ship as client JavaScript.
*/
export function ProjectFilter() {
  const [active, setActive] = useState("All");

  useEffect(() => {
    const cards = document.querySelectorAll<HTMLElement>("[data-project-card]");
    cards.forEach((card) => {
      const category = card.dataset.category ?? "";
      const featured = card.dataset.featured === "true";
      const visible =
        active === "All"
          ? true
          : active === "Featured"
            ? featured
            : category.includes(active.toLowerCase());
      card.style.display = visible ? "" : "none";
    });
  }, [active]);

  return (
    <div className="projects-filter" role="group" aria-label="Filter projects">
      {FILTERS.map((filter) => (
        <button
          key={filter}
          type="button"
          className={`filter-btn ${active === filter ? "active" : ""}`}
          aria-pressed={active === filter}
          onClick={() => setActive(filter)}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}
