"use client";

import { useState } from "react";
import { Briefcase, MapPin } from "lucide-react";
import { EXPERIENCES, type ExperienceItem } from "../data/cv";

type FilterType = "all" | ExperienceItem["type"];

const FILTERS: { id: FilterType; label: string }[] = [
  { id: "all", label: "Toda la trayectoria" },
  { id: "dotnet", label: ".NET & Enterprise" },
  { id: "fullstack", label: "Full-Stack Web" },
  { id: "systems", label: "Sistemas & Redes" },
];

export function ExperienceSection() {
  const [filter, setFilter] = useState<FilterType>("all");

  const visible =
    filter === "all"
      ? EXPERIENCES
      : EXPERIENCES.filter((item) => item.type === filter);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 mb-8">
        {FILTERS.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                active
                  ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      <div className="relative space-y-6 before:absolute before:left-[15px] before:top-3 before:bottom-3 before:w-px before:bg-[var(--border)] sm:before:left-[19px]">
        {visible.map((exp, idx) => (
          <article key={exp.id} className="relative pl-10 sm:pl-12">
            <span
              className={`absolute left-2 top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 sm:left-3 ${
                idx === 0
                  ? "border-[var(--accent)] bg-[var(--accent)]"
                  : "border-[var(--accent)] bg-[var(--background)]"
              }`}
            />

            <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors hover:border-[var(--accent-soft-border)]">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                    <Briefcase className="h-3.5 w-3.5" />
                    <span>{exp.company}</span>
                  </div>
                  <h3 className="mt-1 text-xl font-bold text-[var(--text-primary)]">
                    {exp.role}
                  </h3>
                </div>

                <div className="flex flex-col sm:items-end gap-1 text-xs text-[var(--text-muted)]">
                  <span className="font-mono font-medium text-[var(--text-secondary)]">
                    {exp.period}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {exp.location}
                  </span>
                </div>
              </div>

              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {exp.highlights.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {exp.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
