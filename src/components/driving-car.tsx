"use client";

import { useRef } from "react";
import styles from "./driving-car.module.css";

const wheelRadius = 23;
const viewWidth = 300;
const windowEdge = "M93 44C153 52 187 34 234 39";

function Wheel({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 70)`}>
      <circle r={wheelRadius} fill="#09141c" />
      <circle r="18" fill="#1c3347" stroke="url(#zc-rim)" strokeWidth="1.7" />
      <circle r="14.3" fill="url(#zc-disc)" />
      <path
        className={styles.vanes}
        d="M-14 4Q-12-10 8-12L5-9Q-6-8-14 4M14-4Q12 10-8 12L-5 9Q6 8 14-4Z"
        fill="#0d1f2d"
      />
      <circle r="3" fill="#2e4457" />
    </g>
  );
}

function ConceptCar() {
  return (
    <svg viewBox="0 -15 300 106" fill="none">
      <defs>
        <clipPath id="zc-window">
          <path d={`${windowEdge}V-40H93Z`} />
        </clipPath>
        <linearGradient id="zc-alloy" x2="0.07" y2="1">
          <stop stopColor="#6c8397" />
          <stop offset=".3" stopColor="#c6d9e5" />
          <stop offset=".46" stopColor="#f4f8fc" />
          <stop offset=".6" stopColor="#a5bacc" />
          <stop offset=".85" stopColor="#597285" />
          <stop offset="1" stopColor="#243c52" />
        </linearGradient>
        <linearGradient id="zc-glass" x1=".38" y1="0" x2=".46" y2="1">
          <stop stopColor="#4c677f" />
          <stop offset=".4" stopColor="#1c3244" />
          <stop offset="1" stopColor="#071421" />
        </linearGradient>
        <linearGradient id="zc-wind" x1=".22" y1="0" x2=".9" y2=".85">
          <stop stopColor="#b9dcf5" stopOpacity="0" />
          <stop offset=".58" stopColor="#8bafc8" />
          <stop offset=".82" stopColor="#3e647e" />
          <stop offset="1" stopColor="#17374d" />
        </linearGradient>
        <linearGradient id="zc-facing" x1=".46" y1="0" x2=".52" y2="1">
          <stop stopColor="#f9ffff" />
          <stop offset=".54" stopColor="#cedde5" />
          <stop offset="1" stopColor="#688497" />
        </linearGradient>
        <linearGradient id="zc-edge">
          <stop stopColor="#077088" />
          <stop offset=".38" stopColor="#31d9fe" />
          <stop offset=".76" stopColor="#acffff" />
          <stop offset="1" stopColor="#27cef7" />
        </linearGradient>
        <linearGradient id="zc-rim" x1=".28" y1="0" x2=".74" y2="1">
          <stop stopColor="#f1fdff" />
          <stop offset=".44" stopColor="#8297ab" />
          <stop offset=".7" stopColor="#324759" />
          <stop offset="1" stopColor="#d7ecf3" />
        </linearGradient>
        <radialGradient id="zc-shade">
          <stop stopColor="#112940" stopOpacity=".53" />
          <stop offset="1" stopColor="#22354f" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="zc-disc" x1=".1" y1="0" x2=".74" y2="1">
          <stop stopColor="#eef6fe" />
          <stop offset=".4" stopColor="#92a5ba" />
          <stop offset=".48" stopColor="#546d84" />
          <stop offset=".61" stopColor="#f3f8fb" />
          <stop offset="1" stopColor="#8fa4b6" />
        </linearGradient>
        <linearGradient id="zc-jet">
          <stop stopColor="#337df0" stopOpacity="0" />
          <stop offset=".58" stopColor="#2daeff" />
          <stop offset="1" stopColor="#77ffff" />
        </linearGradient>
        <radialGradient id="zc-glow">
          <stop stopColor="white" />
          <stop offset=".28" stopColor="#7cffff" />
          <stop offset="1" stopColor="#19d8ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="150" cy="92" rx="147" ry="9" fill="url(#zc-shade)" />
      <g className={styles.trail}>
        <path d="M-286 66L15 56V68Z M-180 79L19 71V75Z M-195 51L13 49V52Z" fill="url(#zc-jet)" />
        <path d="M-114 64L13 60V64Z" fill="white" />
        <ellipse cx="5" cy="62" rx="44" ry="11" fill="url(#zc-glow)" />
      </g>
      <path
        d="M9 44C12 38 21 38 42 34C74 26 93 11 131 11C170 11 205 30 244 39C262 43 295 49 292 69Q291 78 251 84H47Q9 83 9 62Z"
        fill="url(#zc-alloy)"
        stroke="#5e7484"
        strokeWidth="1.6"
      />
      <path
        d="M9 43C58 41 83 13 130 13C174 13 205 31 264 46C235 41 202 40 165 46C115 55 73 42 45 45L9 53Z"
        fill="url(#zc-glass)"
      />
      <path d="M145 17Q174 19 220 38L182 35Q175 30 145 17Z" fill="url(#zc-wind)" />
      <path d="M59 40C95 29 100 17 140 17L109 30Z" fill="url(#zc-wind)" opacity=".73" />
      <path
        d="M59 38C102 19 114 14 143 16Q157 17 180 27Q157 19 143 18C115 17 102 22 59 38Z"
        fill="#c9e9ff"
      />
      <g clipPath="url(#zc-window)">
        <g className={styles.copilot}>
          <image
            href="/copilot.webp?v=2"
            x="104"
            y="-25"
            width="86"
            height="86"
            transform="rotate(-5 147 18)"
          />
        </g>
      </g>
      <path d="M65 46C131 65 163 41 225 43C201 51 182 69 156 70L87 77Z" fill="url(#zc-facing)" />
      <path d="M80 78C117 71 156 74 196 62Q183 70 177 77L84 82Z" fill="#2f5064" />
      <path
        d="M11 65Q20 74 82 77Q188 80 218 71L284 68L290 73Q281 82 252 83L207 82L195 86H88L82 82L32 79Q15 78 11 65Z"
        fill="#102232"
      />
      <path d="M89 79L203 75L194 79L93 82Z" fill="url(#zc-edge)" />
      <path d="M9 44L51 41L24 46L9 48Z" fill="#ff444b" />
      <path d="M226 42Q280 41 291 61L292 69Q288 76 265 80L254 51Z" fill="#102433" />
      <path
        d={`${windowEdge}Q276 42 290 59Q264 45 226 44C178 42 151 56 93 44Z`}
        fill="url(#zc-edge)"
      />
      <path d="M184 43Q253 34 287 56Q249 38 184 43Z" fill="white" />
      <path
        d="M31 77C27 32 90 32 87 78M209 78C204 32 270 30 264 78"
        fill="#152231"
        stroke="#d2dfe7"
        strokeWidth="2"
      />
      <Wheel x={59} />
      <Wheel x={236} />
      <ellipse className={styles.pulse} cx="105" cy="45" rx="34" ry="9" fill="url(#zc-glow)" />
      <ellipse className={styles.headlamp} cx="283" cy="55" rx="21" ry="7" fill="url(#zc-glow)" />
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
    const exit = track.clientWidth - vehicle.offsetLeft + vehicle.clientWidth * 0.15;
    const entry = -(vehicle.offsetLeft + vehicle.clientWidth);
    const duration = 3300;
    const exitOffset = 0.57;
    const entryOffset = 0.58;
    const route = [
      { x: 0, offset: 0, easing: "cubic-bezier(.38,0,.70,.62)" },
      { x: exit, offset: exitOffset, easing: "step-end" },
      { x: entry, offset: entryOffset, easing: "cubic-bezier(.24,.54,.55,1)" },
      { x: 0, offset: 1 },
    ];
    vehicle.animate(
      route.map(({ x, ...frame }) => ({ ...frame, transform: `translateX(${x}px)` })),
      duration,
    );

    // Lean back at launch, then nod forward and settle as the car slows.
    vehicle.querySelector("." + styles.copilot)?.animate(
      [
        { tilt: 0, offset: 0 },
        { tilt: -12, offset: 0.11 },
        { tilt: 15, offset: 0.24 },
        { tilt: -8, offset: 0.39 },
        { tilt: -6, offset: entryOffset },
        { tilt: 19, offset: 0.73 },
        { tilt: -7, offset: 0.85 },
        { tilt: 3, offset: 0.94 },
        { tilt: 0, offset: 1 },
      ].map(({ tilt, offset }) => ({
        transform: `rotate(${tilt}deg)`,
        offset,
        easing: "ease-in-out",
      })),
      duration,
    );

    // Rotate the openings, keeping the reflected light stationary on each wheel.
    const radius = (wheelRadius * vehicle.clientWidth) / viewWidth;
    vehicle.querySelectorAll("." + styles.vanes).forEach((vanes) => {
      vanes.animate(
        route.map(({ x, ...frame }) => ({ ...frame, transform: `rotate(${x / radius}rad)` })),
        duration,
      );
    });
    vehicle.querySelector("." + styles.pulse)?.animate(
      [
        { opacity: 0, transform: "translate(0,0)" },
        { opacity: 1, transform: "translate(108px,-5px)", offset: 0.56 },
        { opacity: 1, transform: "translate(178px,10px)", offset: 0.85 },
        { opacity: 0, transform: "translate(178px,10px)" },
      ],
      duration * 0.32,
    );
    vehicle.querySelector("." + styles.trail)?.animate(
      [
        { opacity: 0, transform: "scaleX(0)" },
        { opacity: 1, transform: "scaleX(0.78)", offset: 0.44 },
        { opacity: 1, transform: "scaleX(1.3)", offset: 0.78 },
        { opacity: 0, transform: "scaleX(1.4)" },
      ],
      duration * exitOffset,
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
            <ConceptCar />
          </span>
        </span>
      </a>
    </div>
  );
}
