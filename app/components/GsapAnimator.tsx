"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface GsapAnimatorProps {
  children: ReactNode;
}

export function GsapAnimator({ children }: GsapAnimatorProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let heroCardEl: HTMLElement | null = null;
    let onHeroMove: ((e: PointerEvent) => void) | null = null;
    let onHeroLeave: (() => void) | null = null;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        // 1. Hero entrance choreography
        const heroTl = gsap.timeline({
          defaults: { ease: "power3.out", duration: 0.7 },
        });

        const heroCards = root.querySelectorAll("[data-gsap='hero-card']");
        if (heroCards.length) {
          heroTl.from(heroCards, {
            y: 24,
            opacity: 0,
            stagger: 0.1,
            clearProps: "transform",
          });
        }

        const heroItems = root.querySelectorAll("[data-gsap='hero-item']");
        if (heroItems.length) {
          heroTl.from(
            heroItems,
            {
              y: 16,
              opacity: 0,
              duration: 0.55,
              stagger: 0.07,
              clearProps: "transform",
            },
            "-=0.45"
          );
        }

        const heroTags = root.querySelectorAll("[data-gsap='hero-tag']");
        if (heroTags.length) {
          heroTl.from(
            heroTags,
            {
              scale: 0.9,
              y: 8,
              opacity: 0,
              duration: 0.4,
              stagger: 0.035,
              ease: "back.out(1.4)",
              clearProps: "transform",
            },
            "-=0.35"
          );
        }

        // 2. Ambient hero orb float + pointer follow
        const orb = root.querySelector<HTMLElement>("[data-gsap='hero-orb']");
        heroCardEl = root.querySelector<HTMLElement>("[data-gsap='hero-card']");
        if (orb && heroCardEl) {
          gsap.to(orb, {
            x: -18,
            y: 14,
            scale: 1.08,
            duration: 5.5,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });

          const quickX = gsap.quickTo(orb, "xPercent", {
            duration: 0.6,
            ease: "power2.out",
          });
          const quickY = gsap.quickTo(orb, "yPercent", {
            duration: 0.6,
            ease: "power2.out",
          });

          onHeroMove = (e: PointerEvent) => {
            if (!heroCardEl) return;
            const rect = heroCardEl.getBoundingClientRect();
            const relX = (e.clientX - rect.left) / rect.width - 0.5;
            const relY = (e.clientY - rect.top) / rect.height - 0.5;
            quickX(relX * 28);
            quickY(relY * 28);
          };

          onHeroLeave = () => {
            quickX(0);
            quickY(0);
          };

          heroCardEl.addEventListener("pointermove", onHeroMove);
          heroCardEl.addEventListener("pointerleave", onHeroLeave);
        }

        // 3. Section headers reveal
        const headers = root.querySelectorAll<HTMLElement>(
          "[data-gsap='section-header']"
        );
        headers.forEach((header) => {
          const childrenEls = header.querySelectorAll(":scope > *");
          gsap.from(childrenEls.length ? childrenEls : header, {
            y: 20,
            opacity: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: header,
              start: "top 86%",
              once: true,
            },
          });
        });

        // 4. Staggered card grids (Stack, Education, Contact)
        const cardGroups = root.querySelectorAll<HTMLElement>(
          "[data-gsap='card-grid']"
        );
        cardGroups.forEach((group) => {
          const cards = group.querySelectorAll("[data-gsap='card-item']");
          if (!cards.length) return;
          gsap.from(cards, {
            y: 26,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: group,
              start: "top 85%",
              once: true,
            },
          });
        });

        // 5. Skill & soft-skill pills cascade inside #stack
        const pillGroups = root.querySelectorAll<HTMLElement>(
          "[data-gsap='pill-group']"
        );
        pillGroups.forEach((group) => {
          const pills = group.querySelectorAll("[data-gsap='pill']");
          if (!pills.length) return;
          gsap.from(pills, {
            scale: 0.92,
            y: 10,
            opacity: 0,
            duration: 0.4,
            stagger: 0.025,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: group,
              start: "top 86%",
              once: true,
            },
          });
        });

        // 6. Single reveal blocks
        const revealBlocks = root.querySelectorAll<HTMLElement>(
          "[data-gsap='reveal']"
        );
        revealBlocks.forEach((el) => {
          gsap.from(el, {
            y: 24,
            opacity: 0,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          });
        });
      }, root);

      return () => {
        if (heroCardEl && onHeroMove) {
          heroCardEl.removeEventListener("pointermove", onHeroMove);
        }
        if (heroCardEl && onHeroLeave) {
          heroCardEl.removeEventListener("pointerleave", onHeroLeave);
        }
        ctx.revert();
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
