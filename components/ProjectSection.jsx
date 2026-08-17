'use client';

import React from 'react';
import { ExternalLink, Code, Layers } from 'lucide-react';

const projects = [
  {
    title: 'Offlix Edu Platform',
    description: 'An educational platform and enterprise tool built for modern learning environments.',
    tech: ['Next.js', 'Tailwind', 'PostgreSQL'],
    link: '#',
  },
  {
    title: 'Full CRUD Social Media App',
    description: 'Custom mini social platform with secure authentication and activity-based ranking.',
    tech: ['PHP', 'MySQL', 'JavaScript'],
    link: '#',
  },
];

export default function ProjectSection() {
  return (
    <div className="w-full flex flex-col gap-4">
      <div className="px-1 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-2">
        <Layers className="w-4 h-4" style={{ color: 'var(--accent-color)' }} />
        Featured Projects
      </div>
      
      <div className="flex flex-col gap-3">
        {projects.map((project, idx) => (
          <div
            key={idx}
            className="p-5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-color)] backdrop-blur-md shadow-sm transition-all duration-300 hover:border-[var(--accent-color)] group flex flex-col gap-3"
          >
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-bold text-base text-[var(--text-primary)] group-hover:text-[var(--accent-color)] transition-colors">
                {project.title}
              </h3>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--accent-color)] transition-colors"
                aria-label="View project"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed font-normal">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.tech.map((t, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-[var(--bg-primary)] border border-[var(--border-color)] text-[var(--text-muted)]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}