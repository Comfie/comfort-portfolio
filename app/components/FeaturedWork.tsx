"use client";

import { Children, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

type FeaturedWorkProps = {
  projects: { slug: string; name: string }[];
  children: ReactNode;
};

export default function FeaturedWork({ projects, children }: FeaturedWorkProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const panels = Children.toArray(children);

  function handleKeys(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = projects.length;
    let nextIndex: number;

    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        nextIndex = (index + 1) % count;
        break;
      case "ArrowLeft":
      case "ArrowUp":
        nextIndex = (index + count - 1) % count;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = count - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    setActiveIndex(nextIndex);
    tabs.current[nextIndex]?.focus();
  }

  return (
    <div className="featured-layout" data-reveal>
      <div className="featured-tabs" role="tablist" aria-label="Featured projects" aria-orientation="vertical">
        {projects.map(({ slug, name }, index) => (
          <button
            key={slug}
            ref={(tab) => { tabs.current[index] = tab; }}
            id={`featured-tab-${slug}`}
            type="button"
            role="tab"
            aria-controls={`featured-panel-${slug}`}
            aria-selected={activeIndex === index}
            tabIndex={activeIndex === index ? 0 : -1}
            onClick={() => setActiveIndex(index)}
            onKeyDown={(event) => handleKeys(event, index)}
          >
            <span>{name}</span>
            <span className="tab-arrow" aria-hidden="true">→</span>
          </button>
        ))}
      </div>
      <div className="featured-panels">
        {projects.map(({ slug }, index) => (
          <div
            key={slug}
            className="featured-panel"
            id={`featured-panel-${slug}`}
            role="tabpanel"
            aria-labelledby={`featured-tab-${slug}`}
            hidden={activeIndex !== index}
            tabIndex={0}
          >
            {panels[index]}
          </div>
        ))}
      </div>
    </div>
  );
}
