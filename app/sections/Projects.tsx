"use client";
import { useState } from "react";
import Link from "next/link";
import { projects } from "../data/projects";

const statusColor: Record<string, string> = {
  Live: "text-green-400 border-green-400/30 bg-green-400/5",
  "In Development": "text-accent border-accent/30 bg-accent/5",
  "Personal Project": "text-blue-400 border-blue-400/30 bg-blue-400/5",
  Delivered: "text-purple-400 border-purple-400/30 bg-purple-400/5",
};

export default function Projects() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="projects" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Label */}
        <div className="reveal flex items-center gap-3 mb-16">
          <span className="font-mono text-xs text-accent tracking-widest uppercase" style={{ fontFamily: 'var(--font-jetbrains), monospace' }}>
            04 / Projects
          </span>
          <span className="block flex-1 max-w-xs h-px bg-border" />
        </div>

        <div className="reveal mb-16 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h2
            className="font-display"
            style={{ fontFamily: 'var(--font-syne), sans-serif', fontWeight: 800, fontSize: 'clamp(32px, 5vw, 56px)', lineHeight: 1.1 }}
          >
            Things I have
            <span className="text-accent"> shipped.</span>
          </h2>
          <a
            href="https://github.com/comfie"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-sm text-muted hover:text-accent transition-colors flex items-center gap-2"
            style={{ fontFamily: 'var(--font-jetbrains), monospace' }}
          >
            github.com/comfie →
          </a>
        </div>

        {/* Featured project */}
        <div className="reveal mb-8">
          <div
            className="relative border border-accent/40 bg-surface p-8 md:p-12 group overflow-hidden"
            onMouseEnter={() => setHovered(0)}
            onMouseLeave={() => setHovered(null)}
            data-hover
          >
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute top-0 left-0 right-0 h-px bg-accent" />

            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-6">
              <div>
                <div className="flex items-center gap-4 mb-3">
                  <span className="font-mono text-xs text-accent/50" style={{ fontFamily: 'var(--font-jetbrains), monospace' }}>
                    {projects[0].number}
                  </span>
                  <span
                    className={`font-mono text-xs px-2.5 py-1 border ${statusColor[projects[0].status]}`}
                    style={{ fontFamily: 'var(--font-jetbrains), monospace' }}
                  >
                    {projects[0].status}
                  </span>
                  <span className="font-mono text-xs text-accent/30 border border-accent/20 px-2 py-0.5" style={{ fontFamily: 'var(--font-jetbrains), monospace' }}>
                    ★ Featured
                  </span>
                </div>
                <h3
                  className="font-display text-4xl font-800 text-text mb-1"
                  style={{ fontFamily: 'var(--font-syne), sans-serif', fontWeight: 800 }}
                >
                  {projects[0].name}
                </h3>
                <p className="font-body text-muted text-lg">{projects[0].tagline}</p>
              </div>
            </div>

            <p className="font-body text-muted/80 leading-relaxed max-w-2xl mb-8">
              {projects[0].description}
            </p>

            <div className="flex flex-wrap gap-2">
              {projects[0].stack.map((s) => (
                <span
                  key={s}
                  className="font-mono text-xs text-accent/70 border border-accent/20 bg-accent/5 px-2.5 py-1"
                  style={{ fontFamily: 'var(--font-jetbrains), monospace' }}
                >
                  {s}
                </span>
              ))}
            </div>

            {projects[0].caseStudy && (
              <Link
                href={`/work/${projects[0].slug}/`}
                className="inline-flex items-center gap-2 font-display text-sm text-accent hover:text-text transition-colors mt-8"
                style={{ fontFamily: "var(--font-syne), sans-serif", fontWeight: 700 }}
              >
                Read case study →
              </Link>
            )}
          </div>
        </div>

        {/* Grid projects */}
        <div className="stagger grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.slice(1).map((project, i) => (
            <div
              key={project.number}
              className="relative border border-border bg-surface p-7 group hover:border-accent/40 transition-all duration-300 overflow-hidden"
              onMouseEnter={() => setHovered(i + 1)}
              onMouseLeave={() => setHovered(null)}
              data-hover
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs text-muted/40" style={{ fontFamily: 'var(--font-jetbrains), monospace' }}>
                  {project.number}
                </span>
                <div className="flex items-center gap-2">
                  {project.highlight && (
                    <span className="font-mono text-xs text-accent/30 border border-accent/20 px-2 py-0.5" style={{ fontFamily: 'var(--font-jetbrains), monospace' }}>
                      ★ Featured
                    </span>
                  )}
                  <span
                    className={`font-mono text-xs px-2 py-0.5 border ${statusColor[project.status]}`}
                    style={{ fontFamily: 'var(--font-jetbrains), monospace' }}
                  >
                    {project.status}
                  </span>
                  {project.links.live && project.status !== "Live" && (
                    <span className="font-mono text-xs px-2 py-0.5 border text-green-400 border-green-400/30 bg-green-400/5" style={{ fontFamily: 'var(--font-jetbrains), monospace' }}>
                      Live
                    </span>
                  )}
                </div>
              </div>

              <h3
                className="font-display text-xl font-700 text-text mb-1 group-hover:text-accent transition-colors"
                style={{ fontFamily: 'var(--font-syne), sans-serif', fontWeight: 700 }}
              >
                {project.name}
              </h3>
              <p className="font-body text-muted text-sm mb-4">{project.tagline}</p>
              <p className="font-body text-muted/70 text-sm leading-relaxed mb-6 line-clamp-3">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.stack.slice(0, 4).map((s) => (
                  <span
                    key={s}
                    className="font-mono text-xs text-text/40 bg-dim px-2 py-0.5"
                    style={{ fontFamily: 'var(--font-jetbrains), monospace' }}
                  >
                    {s}
                  </span>
                ))}
                {project.stack.length > 4 && (
                  <span className="font-mono text-xs text-muted/40 px-2 py-0.5" style={{ fontFamily: 'var(--font-jetbrains), monospace' }}>
                    +{project.stack.length - 4} more
                  </span>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-4">
                {project.caseStudy && (
                  <Link
                    href={`/work/${project.slug}/`}
                    className="inline-flex items-center gap-2 font-mono text-xs text-accent hover:text-text transition-colors"
                    style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                  >
                    Read case study →
                  </Link>
                )}
                {project.links.live && (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-xs text-green-400 hover:text-green-300 transition-colors"
                    style={{ fontFamily: "var(--font-jetbrains), monospace" }}
                  >
                    ↗ View Live
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
