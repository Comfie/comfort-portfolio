"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

const domains = ["compliance", "banking", "commerce"];
const rotationInterval = 2800;

export default function HeroDomains() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [motionAllowed, setMotionAllowed] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => setMotionAllowed(!preference.matches);

    syncPreference();
    preference.addEventListener("change", syncPreference);
    return () => preference.removeEventListener("change", syncPreference);
  }, []);

  useEffect(() => {
    if (!motionAllowed || !playing) return;

    const timer = window.setInterval(() => {
      if (!document.hidden) setActiveIndex((index) => (index + 1) % domains.length);
    }, rotationInterval);
    return () => window.clearInterval(timer);
  }, [motionAllowed, playing]);

  return (
    <span className="hero-domains" data-rotating={motionAllowed || undefined}>
      <span className="hero-domain-list">compliance, banking and commerce.</span>
      {motionAllowed && (
        <span className="hero-domain-rotator">
          <span key={activeIndex} className="hero-domain-value" aria-hidden="true">
            {domains[activeIndex]}.
          </span>
          <button
            className="hero-domain-toggle"
            type="button"
            aria-label={playing ? "Pause industry rotation" : "Play industry rotation"}
            onClick={() => setPlaying((current) => !current)}
          >
            {playing ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
          </button>
        </span>
      )}
    </span>
  );
}
