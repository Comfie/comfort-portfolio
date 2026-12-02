"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const sections = [
  { id: "projects", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

export default function SectionNav({ trackSections }: { trackSections: boolean }) {
  const [activeId, setActiveId] = useState<string>();

  useEffect(() => {
    if (!trackSections) return;

    const targets = sections.map(({ id }) => document.getElementById(id)).reverse();
    const header = document.querySelector(".site-header");
    let frame = 0;

    function update() {
      frame = 0;
      const viewport = document.documentElement;
      if (window.scrollY + viewport.clientHeight >= viewport.scrollHeight - 4) {
        setActiveId("contact");
        return;
      }

      const readingLine = (header?.getBoundingClientRect().bottom ?? 0) + 40;
      const current = targets.find(
        (section) => section && section.getBoundingClientRect().top <= readingLine
      );
      setActiveId(current?.id);
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.cancelAnimationFrame(frame);
    };
  }, [trackSections]);

  return (
    <nav aria-label="Main navigation">
      {sections.map(({ id, label }) => (
        <Link
          key={id}
          href={trackSections ? `#${id}` : `/#${id}`}
          aria-current={activeId === id ? "location" : undefined}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
