"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import type { sections as siteSections } from "@/data/section-order";
import { DrivingCar } from "./driving-car";

export function SiteHeader({ sections }: { sections: (typeof siteSections)[number][] }) {
  const [current, setCurrent] = useState<string>("about");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const navigation = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const compact = matchMedia("(max-width: 579px)");
    function close() {
      setMenuOpen(false);
    }
    function handleOutside(event: Event) {
      const target = event.target;
      if (
        target instanceof Node &&
        !menuButton.current?.contains(target) &&
        !navigation.current?.contains(target)
      ) {
        close();
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        close();
        menuButton.current?.focus();
      }
    }
    compact.addEventListener("change", close);
    document.addEventListener("pointerdown", handleOutside);
    document.addEventListener("focusin", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      compact.removeEventListener("change", close);
      document.removeEventListener("pointerdown", handleOutside);
      document.removeEventListener("focusin", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  useEffect(() => {
    const targets = sections.map(({ id }) => document.getElementById(id));
    function trackSection() {
      const visible = targets.filter(
        (target) => target && target.getBoundingClientRect().top <= 110,
      );
      const atEnd =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      setCurrent(atEnd ? sections[sections.length - 1].id : (visible.at(-1)?.id ?? sections[0].id));
    }
    trackSection();
    window.addEventListener("scroll", trackSection, { passive: true });
    window.addEventListener("resize", trackSection);
    return () => {
      window.removeEventListener("scroll", trackSection);
      window.removeEventListener("resize", trackSection);
    };
  }, [sections]);

  function toggleTheme() {
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("theme", root.dataset.theme);
    } catch {
      // Private browsing may disable local storage.
    }
  }

  return (
    <header className="masthead">
      <div className="wrap header-content">
        <DrivingCar />
        <button
          type="button"
          className="menu-toggle"
          ref={menuButton}
          aria-controls="main-nav"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
          Menu
        </button>
        <nav id="main-nav" ref={navigation} aria-label="Main">
          {sections.map(({ id, label }) => (
            <a
              key={id}
              href={"#" + id}
              onClick={() => setMenuOpen(false)}
              aria-current={current === id ? "location" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="theme"
          aria-label="Switch color theme"
          onClick={toggleTheme}
        >
          <Moon className="moon" />
          <Sun className="sun" />
        </button>
      </div>
    </header>
  );
}
