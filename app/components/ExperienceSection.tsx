"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase, MapPin } from "lucide-react";
import { EXPERIENCES, type ExperienceItem } from "../data/cv";

gsap.registerPlugin(ScrollTrigger);

type FilterType = "all" | ExperienceItem["type"];

const FILTERS: { id: FilterType; label: string }[] = [
  { id: "all", label: "Toda la trayectoria" },
  { id: "dotnet", label: ".NET & Enterprise" },
  { id: "fullstack", label: "Full-Stack Web" },
  { id: "systems", label: "Sistemas & Redes" },
];

export function ExperienceSection() {
  const [filter, setFilter] = useState<FilterType>("all");
  const timelineRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLSpanElement>(null);
  const hasFilteredRef = useRef(false);

  const visible =
    filter === "all"
      ? EXPERIENCES
      : EXPERIENCES.filter((item) => item.type === filter);

  useEffect(() => {
    const timeline = timelineRef.current;
    const track = trackRef.current;
    if (!timeline) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        if (track) {
          gsap.from(track, {
            scaleY: 0,
            transformOrigin: "top center",
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: {
              trigger: timeline,
              start: "top 82%",
              once: true,
            },
          });
        }

        const items = timeline.querySelectorAll<HTMLElement>("[data-exp-item]");
        items.forEach((item) => {
          const dot = item.querySelector("[data-exp-dot]");
          const card = item.querySelector("[data-exp-card]");

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: item,
              start: "top 85%",
              once: true,
            },
          });

          if (dot) {
            tl.from(dot, {
              scale: 0,
              duration: 0.35,
              ease: "back.out(1.8)",
              clearProps: "transform",
            });
          }

          if (card) {
            tl.from(
              card,
              {
                y: 22,
                opacity: 0,
                duration: 0.55,
                ease: "power3.out",
                clearProps: "transform",
              },
              dot ? "-=0.2" : 0
            );
          }
        });
      }, timeline);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    if (!hasFilteredRef.current) return;
    const timeline = timelineRef.current;
    if (!timeline) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          timeline.querySelectorAll("[data-exp-card]"),
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            stagger: 0.08,
            ease: "power2.out",
            clearProps: "transform",
          }
        );

        gsap.fromTo(
          timeline.querySelectorAll("[data-exp-dot]"),
          { scale: 0.4, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.35,
            stagger: 0.08,
            ease: "back.out(1.7)",
            clearProps: "transform",
          }
        );
      }, timeline);

      ScrollTrigger.refresh();
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [filter]);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 mb-8">
        {FILTERS.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => {
                hasFilteredRef.current = true;
                setFilter(f.id);
              }}
              className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${active
                  ? "border-(--accent) bg-(--accent) text-white"
                  : "border-(--border) bg-(--surface) text-(--text-secondary) hover:border-(--text-muted) hover:text-foreground"
                }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      <div ref={timelineRef} className="relative space-y-6">
        <span
          ref={trackRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-3.75 top-3 bottom-3 w-px bg-(--border) sm:left-4.75"
        />
        {visible.map((exp, idx) => (
          <article key={exp.id} data-exp-item className="relative pl-10 sm:pl-12">
            <span
              data-exp-dot
              className={`absolute left-2 top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 sm:left-3 ${idx === 0
                  ? "border-(--accent) bg-(--accent)"
                  : "border-(--accent) bg-background"
                }`}
            />

            <div
              data-exp-card
              className="rounded-3xl border border-(--border) bg-(--surface) p-6 transition-colors hover:border-(--accent-soft-border)"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-(--accent)">
                    <Briefcase className="h-3.5 w-3.5" />
                    <span>{exp.company}</span>
                  </div>
                  <h3 className="mt-1 text-xl font-bold text-foreground">
                    {exp.role}
                  </h3>
                </div>

                <div className="flex flex-col sm:items-end gap-1 text-xs text-(--text-muted)">
                  <span className="font-mono font-medium text-(--text-secondary)">
                    {exp.period}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {exp.location}
                  </span>
                </div>
              </div>

              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-(--text-secondary)">
                {exp.highlights.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-(--accent)" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {exp.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-(--border) bg-(--surface-muted) px-2.5 py-1 font-mono text-xs text-(--text-secondary)"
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
