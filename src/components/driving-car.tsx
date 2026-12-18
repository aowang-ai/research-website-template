"use client";

import { useRef } from "react";
import styles from "./driving-car.module.css";

const wheelRadius = 22;
const viewWidth = 240;

function Wheel({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 79)`}>
      <circle r={wheelRadius} fill="url(#zc-tire)" />
      <circle r="15.5" fill="url(#zc-rim)" stroke="#121e46" strokeWidth="2" />
      <circle r="11.5" fill="url(#zc-glass)" />
      <g className={styles.rim}>
        <circle r="10.5" stroke="#8bffff" strokeWidth="2.6" strokeDasharray="39 6 14 7" />
        <path d="M-12-1a12 12 0 0 1 12-11" stroke="white" strokeWidth="2" />
      </g>
      <circle r="6.5" fill="url(#zc-rim)" />
    </g>
  );
}

function ConceptCar() {
  return (
    <svg viewBox="0 0 240 112" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <linearGradient id="zc-pearl" x2="0" y2="1">
          <stop stopColor="#c4d5fc" />
          <stop offset=".12" stopColor="white" />
          <stop offset=".48" stopColor="#fbfdff" />
          <stop offset=".71" stopColor="#dbeaff" />
          <stop offset=".93" stopColor="#a6b4ef" />
          <stop offset="1" stopColor="#758bd0" />
        </linearGradient>
        <linearGradient id="zc-glass" x1=".85" y1="0" x2=".16" y2=".76">
          <stop stopColor="#abfcff" />
          <stop offset=".25" stopColor="#74d8ff" />
          <stop offset=".53" stopColor="#737bf0" />
          <stop offset=".82" stopColor="#384786" />
          <stop offset="1" stopColor="#23335e" />
        </linearGradient>
        <linearGradient id="zc-tire" x2=".22" y2="1">
          <stop stopColor="#536398" />
          <stop offset=".68" stopColor="#202a51" />
          <stop offset="1" stopColor="#323a70" />
        </linearGradient>
        <linearGradient id="zc-rim" x1=".12" x2=".75" y2="1">
          <stop stopColor="white" />
          <stop offset=".36" stopColor="#d8fbff" />
          <stop offset=".74" stopColor="#acb8ff" />
          <stop offset="1" stopColor="#fff" />
        </linearGradient>
        <linearGradient id="zc-light">
          <stop stopColor="#c178ff" />
          <stop offset=".55" stopColor="#617bff" />
          <stop offset="1" stopColor="#0ce4ef" />
        </linearGradient>
        <linearGradient id="zc-plume">
          <stop stopColor="#b076ff" stopOpacity="0" />
          <stop offset=".4" stopColor="#ae8cff" />
          <stop offset=".78" stopColor="#43dfff" />
          <stop offset="1" stopColor="#b6ffff" />
        </linearGradient>
        <radialGradient id="zc-shadow">
          <stop stopColor="#7f89e2" stopOpacity=".5" />
          <stop offset="1" stopColor="#91b6ff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="zc-halo">
          <stop stopColor="white" />
          <stop offset=".3" stopColor="#91ffff" />
          <stop offset="1" stopColor="#4adfff" stopOpacity="0" />
        </radialGradient>
        <clipPath id="zc-window">
          <path d="M36 41C61 27 72 14 109 14C144 14 158 29 184 41C144 47 80 48 36 41Z" />
        </clipPath>
      </defs>

      <ellipse cx="120" cy="100" rx="119" ry="10" fill="url(#zc-shadow)" />
      <g className={styles.exhaust}>
        <path d="M20 55C-28 55-78 73-188 66C-109 83-12 81 20 73Z" fill="url(#zc-plume)" />
        <path d="M17 60Q-28 61-107 72Q-49 72 17 68Z" fill="white" />
        <path d="M4 53Q-44 49-132 60M2 77Q-42 89-159 80" stroke="url(#zc-plume)" strokeWidth="3" />
        <g className={styles.wake}>
          <path d="M-52 45h-32m-18 0h-6m-4 45h-29m-21-34h-26" stroke="#95baff" strokeWidth="3.5" />
          <path d="M-45 85q1 8 8 9q-7 1-8 9q-1-8-8-9q7-1 8-9" fill="#ab91ff" />
        </g>
      </g>

      <g className={styles.shell}>
        <path d="M25 75Q35 92 58 92H182Q209 92 221 74Z" fill="#5363ab" />
        <path
          d="M8 63C8 49 18 42 35 35C58 24 73 9 109 9C146 9 164 25 188 36C213 40 232 46 233 63C235 80 219 86 202 87H39C20 87 8 80 8 63Z"
          fill="url(#zc-pearl)"
          stroke="#8096cb"
          strokeWidth="2.4"
        />
        <path
          d="M13 54Q39 42 96 48C161 56 202 34 226 54C147 41 116 83 13 54Z"
          fill="white"
          opacity=".8"
        />
        <g clipPath="url(#zc-window)">
          <path fill="url(#zc-glass)" d="M36 14H184V46H36Z" />
          <path d="M64 47L105 8H139L101 47ZM112 47L150 8H158L120 47Z" fill="white" opacity=".18" />
          <path d="M80 22Q110 10 145 24" stroke="#e4faff" strokeWidth="3.5" />
          <path className={styles.glint} d="M0 50L37 9" stroke="white" strokeWidth="15" />
        </g>
        <path d="M37 41C80 48 144 47 183 41" stroke="#203562" strokeWidth="2.5" />
        <path d="M78 68C97 84 130 65 162 72C123 71 104 92 78 68Z" fill="url(#zc-light)" />
        <path d="M83 70C100 79 131 63 157 70" stroke="#fff" strokeWidth="2.5" />
        <path d="M10 56Q16 51 26 51" stroke="#984dbc" strokeWidth="7" />
        <path d="M10 55Q16 51 25 51" stroke="#ffb5fe" strokeWidth="3" />
        <path d="M205 53Q223 53 231 60" stroke="#2463a9" strokeWidth="8" />
        <path d="M205 52Q222 52 231 59" stroke="#65faff" strokeWidth="4" />
        <ellipse className={styles.lights} cx="225" cy="56" rx="20" ry="9" fill="url(#zc-halo)" />
        <path
          d="M28 86A26 26 0 1 1 78 86M162 86A26 26 0 1 1 212 86"
          fill="#7f8fc3"
          stroke="#efffff"
          strokeWidth="2"
        />
      </g>

      <Wheel x={53} />
      <Wheel x={187} />
    </svg>
  );
}

export function DrivingCar() {
  const car = useRef<HTMLSpanElement>(null);

  function drive() {
    const vehicle = car.current;
    if (!vehicle || !vehicle.clientWidth || vehicle.getAnimations().length) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Only the artwork travels. The home link stays put, even during a quick fly-by.
    const track = vehicle.parentElement!;
    const exit = track.clientWidth + vehicle.clientWidth * 0.45;
    const entry = -(vehicle.offsetLeft + vehicle.clientWidth);
    const radius = (wheelRadius * vehicle.clientWidth) / viewWidth;
    const route = [
      { offset: 0, x: 0, easing: "ease-out" },
      { offset: 0.11, x: -2, easing: "cubic-bezier(.48,0,.78,.46)" },
      { offset: 0.52, x: exit, easing: "step-end" },
      { offset: 0.57, x: entry, easing: "cubic-bezier(.13,.55,.36,1)" },
      { offset: 0.91, x: 2, easing: "ease-in-out" },
      { offset: 1, x: 0 },
    ];
    const timing = { duration: 1800 };
    const trip = vehicle.animate(
      route.map(({ x, ...frame }) => ({ ...frame, transform: `translateX(${x}px)` })),
      timing,
    );
    // Match wheel rotation to the distance travelled, including the braking phase.
    vehicle.querySelectorAll("." + styles.rim).forEach((rim) => {
      rim.animate(
        route.map(({ x, ...frame }) => ({ ...frame, transform: `rotate(${x / radius}rad)` })),
        timing,
      );
    });
    vehicle.classList.add(styles.driving);
    trip.onfinish = () => vehicle.classList.remove(styles.driving);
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
            <ConceptCar />
          </span>
        </span>
      </a>
    </div>
  );
}
