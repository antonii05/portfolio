"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  CheckCircle2,
  Layers,
  Radio,
  Server,
  Terminal,
} from "lucide-react";
import { FEATURED_PROJECT } from "../data/cv";

gsap.registerPlugin(ScrollTrigger);

const LAYER_ICONS = {
  frontend: Layers,
  realtime: Radio,
  backend: Server,
} as const;

export function EchoNowShowcase() {
  const [activeLayerId, setActiveLayerId] = useState<string>(
    FEATURED_PROJECT.layers[0].id
  );
  const containerRef = useRef<HTMLDivElement>(null);
  const layerPanelRef = useRef<HTMLDivElement>(null);
  const hasSwitchedLayerRef = useRef(false);

  const activeLayer =
    FEATURED_PROJECT.layers.find((layer) => layer.id === activeLayerId) ??
    FEATURED_PROJECT.layers[0];

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const cards = container.querySelectorAll("[data-echo-card]");
        gsap.from(cards, {
          y: 28,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: container,
            start: "top 84%",
            once: true,
          },
        });

        const highlights = container.querySelectorAll("[data-echo-highlight]");
        gsap.from(highlights, {
          x: -12,
          opacity: 0,
          duration: 0.45,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: container,
            start: "top 80%",
            once: true,
          },
        });

        const pulseDot = container.querySelector("[data-echo-pulse]");
        if (pulseDot) {
          gsap.to(pulseDot, {
            scale: 1.4,
            opacity: 0.45,
            duration: 1.1,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        }
      }, container);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    if (!hasSwitchedLayerRef.current) return;
    const panel = layerPanelRef.current;
    if (!panel) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          panel.querySelectorAll("[data-layer-content]"),
          { y: 10, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.35,
            stagger: 0.04,
            ease: "power2.out",
            clearProps: "transform",
          }
        );

        gsap.fromTo(
          panel.querySelectorAll("[data-layer-chip]"),
          { scale: 0.9, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.28,
            stagger: 0.03,
            ease: "back.out(1.4)",
            clearProps: "transform",
          }
        );
      }, panel);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [activeLayerId]);

  return (
    <div ref={containerRef} className="grid gap-6 lg:grid-cols-12">
      <div
        data-echo-card
        className="lg:col-span-7 flex flex-col justify-between rounded-3xl border border-(--border) bg-(--surface) p-6 sm:p-8"
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-(--accent-soft-border) bg-(--accent-soft) px-3 py-1 font-mono text-xs font-semibold text-(--accent)">
              <span className="h-1.5 w-1.5 rounded-full bg-(--accent)" />
              Proyecto destacado
            </span>
            <span className="font-mono text-xs text-(--text-muted)">
              {FEATURED_PROJECT.period}
            </span>
          </div>

          <h3 className="mt-5 text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            {FEATURED_PROJECT.name}
          </h3>
          <p className="mt-1 text-base font-medium text-(--accent)">
            {FEATURED_PROJECT.subtitle}
          </p>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-(--text-secondary)">
            {FEATURED_PROJECT.summary}
          </p>

          <ul className="mt-6 space-y-3">
            {FEATURED_PROJECT.highlights.map((item) => (
              <li
                key={item}
                data-echo-highlight
                className="flex items-start gap-2.5 text-sm text-(--text-secondary)"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-(--accent)" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 pt-6 border-t border-(--border) flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5">
            {FEATURED_PROJECT.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-(--border) bg-(--surface-muted) px-2.5 py-1 font-mono text-xs text-(--text-secondary)"
              >
                {tech}
              </span>
            ))}
          </div>

          <a
            href={FEATURED_PROJECT.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-(--accent) px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            Ver en GitHub
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div
        data-echo-card
        className="lg:col-span-5 flex flex-col rounded-3xl border border-(--border) bg-(--surface) p-6 sm:p-8"
      >
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-(--text-muted)">
          <Terminal className="h-4 w-4 text-(--accent)" />
          <span>Arquitectura por capas</span>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2">
          {FEATURED_PROJECT.layers.map((layer) => {
            const Icon =
              LAYER_ICONS[layer.id as keyof typeof LAYER_ICONS] ?? Layers;
            const isActive = layer.id === activeLayer.id;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => {
                  hasSwitchedLayerRef.current = true;
                  setActiveLayerId(layer.id);
                }}
                className={`flex flex-col items-center gap-1.5 rounded-2xl border p-3 text-center transition-all cursor-pointer ${isActive
                  ? "border-(--accent) bg-(--accent-soft) text-foreground"
                  : "border-(--border) bg-(--surface-muted) text-(--text-secondary) hover:border-(--text-muted)"
                  }`}
              >
                <Icon
                  className={`h-4 w-4 ${isActive ? "text-(--accent)" : "text-(--text-muted)"
                    }`}
                />
                <span className="text-xs font-semibold">{layer.label}</span>
              </button>
            );
          })}
        </div>

        <div
          ref={layerPanelRef}
          className="mt-5 flex-1 rounded-2xl border border-(--border) bg-(--surface-muted) p-5"
        >
          <span
            data-layer-content
            className="block font-mono text-xs text-(--accent)"
          >
            0{FEATURED_PROJECT.layers.findIndex((l) => l.id === activeLayer.id) + 1} /{" "}
            {activeLayer.label}
          </span>
          <h4
            data-layer-content
            className="mt-2 text-lg font-semibold text-foreground"
          >
            {activeLayer.title}
          </h4>
          <p
            data-layer-content
            className="mt-2 text-sm leading-relaxed text-(--text-secondary)"
          >
            {activeLayer.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {activeLayer.tech.map((item) => (
              <span
                key={item}
                data-layer-chip
                className="rounded-lg border border-(--border) bg-(--surface) px-2.5 py-1 font-mono text-xs text-foreground"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-5 rounded-2xl border border-(--border) bg-(--surface-muted) p-4 font-mono text-xs text-(--text-secondary)">
          <div className="flex items-center justify-between text-(--text-muted)">
            <span>flujo-despliegue</span>
            <span className="inline-flex items-center gap-1.5 text-emerald-500">
              <span
                data-echo-pulse
                className="inline-block h-2 w-2 rounded-full bg-emerald-500"
              />
              activo
            </span>
          </div>
          <p className="mt-2 text-foreground">
            React + TS (Vercel) ⇄ WebSockets ⇄ Laravel API (Docker / Ubuntu Server)
          </p>
        </div>
      </div>
    </div>
  );
}
