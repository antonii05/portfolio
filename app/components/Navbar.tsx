"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Menu, Moon, Sun, X } from "lucide-react";
import { PROFILE } from "../data/cv";

gsap.registerPlugin(ScrollTrigger);

const NAV_LINKS = [
  { href: "#proyecto", label: "Proyecto" },
  { href: "#experiencia", label: "Experiencia" },
  { href: "#stack", label: "Stack" },
  { href: "#formacion", label: "Formación" },
  { href: "#contacto", label: "Contacto" },
];

type Theme = "dark" | "light";

const THEME_EVENT = "portfolio-theme-change";

function getThemeSnapshot(): Theme {
  if (typeof window === "undefined") return "dark";
  const saved = window.localStorage.getItem("portfolio-theme");
  const current: Theme = saved === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", current);
  return current;
}

function getServerThemeSnapshot(): Theme {
  return "dark";
}

function subscribeTheme(callback: () => void): () => void {
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function Navbar() {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    const progress = progressRef.current;
    if (!header || !progress) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(header, {
        y: -18,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.to(progress, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.25,
        },
      });
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const menu = mobileMenuRef.current;
    if (!menu) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(menu, {
        y: -10,
        opacity: 0,
        duration: 0.25,
        ease: "power2.out",
        clearProps: "transform",
      });
      gsap.from(menu.querySelectorAll("li"), {
        x: -8,
        opacity: 0,
        duration: 0.25,
        stagger: 0.04,
        ease: "power2.out",
        clearProps: "transform",
      });
    });

    return () => mm.revert();
  }, [menuOpen]);

  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    window.localStorage.setItem("portfolio-theme", next);
    document.documentElement.setAttribute("data-theme", next);
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-4 z-50 mx-auto w-full max-w-6xl px-4 sm:px-6"
    >
      <nav
        aria-label="Navegación principal"
        className="relative overflow-hidden flex items-center justify-between rounded-2xl border border-(--border) bg-(--surface-glass) px-4 py-3 backdrop-blur-xl shadow-sm transition-colors"
      >
        <span
          ref={progressRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-(--accent)"
        />
        <a
          href="#inicio"
          className="flex items-center gap-3 text-sm font-semibold tracking-tight text-foreground"
        >
          <Image
            src={`/${PROFILE.avatar}`}
            width={72}
            height={72}
            alt={PROFILE.name}
            className="h-9 w-9 rounded-xl border border-(--border)ct-cover shadow-sm"
          />
          <span className="hidden sm:inline">Antonio Blázquez Jiménez</span>
        </a>

        <ul className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="rounded-lg px-3 py-1.5 text-sm font-medium text-(--text-secondary) transition-colors hover:bg-(--surface-muted) hover:text-foreground"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Cambiar a tema claro" : "Cambiar a tema oscuro"
            }
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-(--border) bg-(--surface) text-(--text-secondary) transition-colors hover:border-(--accent) hover:text-foreground cursor-pointer"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href="#contacto"
            className="hidden sm:inline-flex items-center rounded-xl bg-(--accent) px-3.5 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
          >
            Hablemos
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Abrir menú"
            aria-expanded={menuOpen}
            className="flex md:hidden h-9 w-9 items-center justify-center rounded-xl border border-(--border) bg-(--surface) text-foreground cursor-pointer"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          ref={mobileMenuRef}
          className="mt-2 rounded-2xl border border-(--border) bg-(--surface) p-3 shadow-lg md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-xl px-3 py-2 text-sm font-medium text-(--text-secondary) transition-colors hover:bg-(--surface-muted) hover:text-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
