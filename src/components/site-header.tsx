"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { sections } from "@/data/section-order";
import { DrivingCar } from "./driving-car";

export function SiteHeader() {
  const [current, setCurrent] = useState<string>("about");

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
  }, []);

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
        <a className="brand" href="#about" aria-label="Zhiwen Chen, home">
          <DrivingCar />
        </a>
        <nav aria-label="Main">
          {sections.map(({ id, label }) => (
            <a key={id} href={"#" + id} aria-current={current === id ? "location" : undefined}>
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
