"use client";

import { useRef } from "react";
import styles from "./driving-car.module.css";

const wheelRadius = 21;
const viewWidth = 256;

function Wheel({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 70)`}>
      <circle r={wheelRadius} fill="#0d1624" stroke="#314156" strokeWidth="1.4" />
      <circle r="15.7" stroke="url(#zc-alloy)" strokeWidth="2.6" fill="#1e2d42" />
      <path d="M-11-6A12.6 12.6 0 0 0-11 6" stroke="#ff6337" strokeWidth="3.6" />
      <g className={styles.rim}>
        {Array.from({ length: 5 }, (_, i) => (
          <path
            key={i}
            transform={`rotate(${i * 72})`}
            d="M-2-2 -5-14 -1-15 2-5 7-13 9-11 3 1Z"
            fill="url(#zc-alloy)"
          />
        ))}
        <circle r="4" stroke="#d1e4f5" strokeWidth="1.6" fill="#263a51" />
      </g>
    </g>
  );
}

function Roadster() {
  return (
    <svg viewBox={`0 0 ${viewWidth} 104`} fill="none" strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id="zc-paint" x2="0" y2="1">
          <stop stopColor="#ffffff" />
          <stop offset=".24" stopColor="#b5d6ed" />
          <stop offset=".42" stopColor="#f3faff" />
          <stop offset=".57" stopColor="#86b5da" />
          <stop offset=".83" stopColor="#4474a6" />
          <stop offset="1" stopColor="#182d51" />
        </linearGradient>
        <linearGradient id="zc-window" x2=".3" y2="1">
          <stop stopColor="#3b6081" />
          <stop offset=".56" stopColor="#172e47" />
          <stop offset="1" stopColor="#091423" />
        </linearGradient>
        <linearGradient id="zc-alloy" x2=".4" y2="1">
          <stop stopColor="#fff" />
          <stop offset=".49" stopColor="#c3d5e6" />
          <stop offset="1" stopColor="#7288a5" />
        </linearGradient>
        <linearGradient id="zc-jet">
          <stop stopColor="#ff4321" stopOpacity="0" />
          <stop offset=".43" stopColor="#ff5318" />
          <stop offset=".78" stopColor="#ffbf2c" />
          <stop offset="1" stopColor="#fffcd1" />
        </linearGradient>
        <radialGradient id="zc-headlight">
          <stop stopColor="white" />
          <stop offset=".3" stopColor="#b8faff" stopOpacity=".9" />
          <stop offset="1" stopColor="#5bdfff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="zc-heat">
          <stop stopColor="#ffbf35" stopOpacity=".8" />
          <stop offset="1" stopColor="#ff6120" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="zc-shadow">
          <stop stopColor="#111d30" stopOpacity=".48" />
          <stop offset="1" stopColor="#111d30" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="129" cy="89" rx="128" ry="7" fill="url(#zc-shadow)" />
      <g className={styles.wake}>
        <path d="M-148 49H4m-184 30H5m-73-45h69" stroke="#74b6ed" strokeWidth="2.5" />
        <path d="M-202 57h96m-9 28h86" stroke="#ffa33b" strokeWidth="3" />
      </g>
      <g className={styles.exhaust}>
        <ellipse cx="-25" cy="67" rx="54" ry="16" fill="url(#zc-heat)" />
        <g className={styles.flame}>
          <path d="M11 62Q-17 52-65 59l17 4-78 7 69 3-11 5q40 1 79-8Z" fill="url(#zc-jet)" />
          <path d="M10 64Q-11 59-37 65l9 2-36 3q45 2 74-1Z" fill="#fff8ae" />
          <path d="M9 65-16 67l25 1Z" fill="white" />
          <path d="m-55 54-14-2m-14 24-15 2m-32-15-17 1" stroke="#ff812e" strokeWidth="3.2" />
        </g>
      </g>
      <g className={styles.shell}>
        {/* Wheel wells, lower chassis and rear diffuser */}
        <path d="M8 59 28 46h195l23 15-2 16-22 3H33L9 74Z" fill="#101b2b" />
        <path
          d="M9 63 13 55 9 43l4-4 28-4c23-4 39-20 73-20 26 0 43 10 65 22l32 4c19 3 31 10 37 19l3 10-6 6-19 1a25 25 0 1 0-49 0H80a25 25 0 1 0-49 0L9 72Z"
          fill="url(#zc-paint)"
          stroke="#263d59"
          strokeWidth="2.4"
        />
        {/* Wraparound glass and reflected skyline */}
        <path d="M52 37Q89 16 113 17c25 0 43 11 63 21L102 41Z" fill="url(#zc-window)" />
        <path
          d="M65 35q26-14 48-15l-17 5-14 11Zm46-15q18 0 32 6l-31-1-14 12H87Z"
          fill="#8ebcdb"
          opacity=".56"
        />
        <path d="m100 19-7 20h7l6-21Zm34 1 25 18 9 1-22-15Z" fill="#091523" />
        <path d="M55 35q38-19 57-18 27-1 57 17" stroke="#ecf8ff" strokeWidth="1.8" />
        <path d="M9 42 5 36h19l13 3Z" fill="#24374b" />
        <path
          d="M19 44q22-7 48-2 43 9 107-2 43-2 62 12-33-9-60-6-65 10-112 0-14-4-45-2Z"
          fill="#f4fbff"
        />
        <path d="M13 57Q30 33 63 43M182 51q22-15 47 2" stroke="#aacdec" strokeWidth="2.2" />
        <path d="M99 42q-5 13 1 26h54q11-7 5-25" stroke="#2b5277" strokeWidth="1.4" />
        <path d="M74 45q13 8 16 25l63-6-57-1-7-13Z" fill="#174979" />
        <path d="M78 47q10 8 12 18l-3-15Z" fill="#061c35" />
        <path d="m79 75 74-10 21-10-5 17-90 6Z" fill="#103160" />
        <path d="m83 72 72-6 18-10-15 13-75 7Z" fill="#53d7ff" />
        <path d="m81 77 93-4 2 6H80Z" fill="#0e1c2b" />
        <path d="M106 47h11m40-6-4-4" stroke="#162d4c" strokeWidth="2.8" />
        <path
          d="M145 32h10l4 4-2 3h-10q-7-4-2-7Z"
          fill="#152944"
          stroke="#9dcced"
          strokeWidth="1.4"
        />
        {/* Lighting, vents and splitters */}
        <path d="m10 43 27 2-12 9-13-2Z" fill="#2b1e33" />
        <path d="m11 46 20 1-6 4-13-1Z" fill="#ff3a38" />
        <path d="M13 47h14" stroke="#ffd1ae" strokeWidth="1.6" />
        <path d="M11 60h13l4 13-19-3Z" fill="#182637" />
        <path d="M7 64h9v6H7Z" stroke="#7b98af" fill="#070d1b" strokeWidth="1.7" />
        <path d="M216 46q24 2 31 14l-15-1Z" fill="#0c2443" />
        <path d="M223 49q12 2 18 8l-9-1Z" fill="#8effff" />
        <path d="m224 49 10 5 8 2" stroke="white" strokeWidth="2.2" />
        <path d="m225 60 22 3-8 10-10-1 7-5Z" fill="#102039" />
        <path d="m228 75 23-4 2 4-27 4Z" fill="#142136" />
        <g className={styles.lights}>
          <ellipse cx="240" cy="55" rx="26" ry="7" fill="url(#zc-headlight)" />
          <path d="m225 55 15-1 31 1-31 1Z" fill="#e2fdff" />
        </g>
      </g>
      <Wheel x={55} />
      <Wheel x={202} />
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
      { offset: 0.11, x: -4, easing: "cubic-bezier(.48,0,.78,.46)" },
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
            <Roadster />
          </span>
        </span>
      </a>
    </div>
  );
}
