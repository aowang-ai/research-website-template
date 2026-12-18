"use client";

import { useRef } from "react";
import styles from "./driving-car.module.css";

function Silhouette() {
  return (
    <svg viewBox="0 0 256 78" fill="currentColor">
      <defs>
        <linearGradient id="zc-trail">
          <stop stopColor="currentColor" stopOpacity="0" />
          <stop offset="1" stopColor="currentColor" />
        </linearGradient>
      </defs>
      <path
        className={styles.trail}
        fill="url(#zc-trail)"
        d="M-248 42L-2 39V44ZM-162 55L7 53V56Z"
      />
      <path d="M4 34C44 30 69 7 110 7C136 7 154 15 175 24C148 17 135 13 111 13C72 13 44 36 4 34Z" />
      <path d="M97 31C164 24 233 28 251 48C226 33 185 34 97 31Z" />
      <path d="M7 39C11 48 17 52 31 56Q6 56 7 39ZM77 57H171L157 61H82ZM249 51Q245 60 216 57Q236 55 249 51Z" />
      <g fill="none" stroke="currentColor" strokeWidth="5">
        <circle cx="53" cy="54" r="14.4" />
        <circle cx="195" cy="54" r="14.4" />
      </g>
    </svg>
  );
}

export function DrivingCar() {
  const car = useRef<HTMLSpanElement>(null);

  function drive() {
    const vehicle = car.current;
    if (!vehicle || !vehicle.clientWidth || vehicle.getAnimations().length) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Keep the home link stationary. Wrap the mark around only while it is outside the track.
    const track = vehicle.parentElement!;
    const exit = track.clientWidth + vehicle.clientWidth * 0.45;
    const entry = -(vehicle.offsetLeft + vehicle.clientWidth);
    const duration = 1700;
    vehicle.animate(
      [
        { transform: "translateX(0)", offset: 0, easing: "cubic-bezier(.56,0,.77,.45)" },
        { transform: `translateX(${exit}px)`, offset: 0.52, easing: "step-end" },
        {
          transform: `translateX(${entry}px)`,
          offset: 0.57,
          easing: "cubic-bezier(.15,.63,.35,1)",
        },
        { transform: "translateX(0)", offset: 1 },
      ],
      duration,
    );
    vehicle.querySelector("." + styles.trail)?.animate(
      [
        { opacity: 0, transform: "scaleX(0)" },
        { opacity: 0.9, transform: "scaleX(1)", offset: 0.68 },
        { opacity: 0, transform: "scaleX(1.4)" },
      ],
      duration * 0.52,
    );
  }

  return (
    <div className={styles.lane}>
      <a
        className="brand"
        href="#about"
        onClick={drive}
        aria-label="Zhiwen Chen, home"
        onPointerEnter={(event) => {
          if (event.pointerType !== "touch") drive();
        }}
        onFocus={(event) => {
          if (event.currentTarget.matches(":focus-visible")) drive();
        }}
      >
        <span className={styles.track} aria-hidden="true">
          <span className={styles.car} ref={car}>
            <Silhouette />
          </span>
        </span>
      </a>
    </div>
  );
}
