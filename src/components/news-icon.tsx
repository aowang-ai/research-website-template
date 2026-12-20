import type { NewsItem } from "@/data/news";

const artwork = {
  conference: (
    <>
      <path fill="#ff635a" d="M6.4 8.8 1.7 21c-.3.9.5 1.7 1.4 1.4l12.2-4.7Z" />
      <path fill="#ffc331" d="m5 12.5-1.4 3.6 4.3 4.4 3.7-1.4Z" />
      <ellipse
        cx="10.9"
        cy="13.1"
        rx="6.4"
        ry="2.8"
        transform="rotate(45 10.9 13.1)"
        fill="#c23855"
      />
      <path d="M10 12q3-4 1-6t1-4" stroke="#8665f5" fill="none" />
      <path d="M13 14c4-4 5 1 9-2" stroke="#ff9f19" fill="none" />
      <path d="m15 9 2-2" stroke="#f45179" />
      <path fill="#ffb600" d="m5 2 .9 1.9L8 5l-2.1.9L5 8l-1-2.1L2 5l2-1Z" />
      <circle cx="19.8" cy="3.9" r="1.7" fill="#14b8a6" />
      <path fill="#5584ff" d="m20 16 2 2.5-2.5 2-2-2.5Z" />
    </>
  ),
  code: (
    <>
      <path fill="#ff972b" d="M8 16c-1-2-5-1-6 6 7-1 8-5 6-6Z" />
      <path fill="#ffdc46" d="M7 17c-1-1-3 1-3 3 2 0 4-2 3-3Z" />
      <path fill="#5852db" d="M12 7C8 6 4 7 2 12l6 1 3 3 1 6c5-2 6-6 5-10Z" />
      <path fill="#459dff" d="M6 12C10 4 17 1 22 2c1 5-2 12-10 16Z" />
      <path fill="#2464da" d="M9 15C16 12 21 6 22 2c1 5-2 12-10 16Z" />
      <circle cx="15.5" cy="8.5" r="3.2" fill="#e6f8ff" />
      <circle cx="15.5" cy="8.5" r="1.7" fill="#254fa7" />
    </>
  ),
  journal: (
    <>
      <path fill="#ec8a20" d="M1 7c4-1 8 0 11 2 3-2 7-3 11-2v13c-4-1-8 0-11 2-3-2-7-3-11-2Z" />
      <path fill="#ffcc45" d="M3 4c3 0 7 1 9 4v12c-2-3-6-4-9-4Z" />
      <path fill="#ffaf28" d="M21 4c-3 0-7 1-9 4v12c2-3 6-4 9-4Z" />
      <path fill="#f25568" d="M6 4.4q2 .4 3.5 1.3v7L7.7 11 6 11.8Z" />
      <path
        fill="#ffdf52"
        stroke="var(--paper)"
        d="M18 0q.8 5.2 6 6-5.2.8-6 6-.8-5.2-6-6 5.2-.8 6-6Z"
      />
    </>
  ),
  internship: (
    <>
      <path fill="#0d9488" d="m3 13 3-5q.6-1 2-1h5q1 0 2 1l3 4 3 1q2 .6 2 3v2H1v-3q0-2 2-2Z" />
      <path fill="#a7f3ed" d="m5.5 12 2-3.2H10V12Zm6.2 0V8.8H14l2.3 3.2Z" />
      <path fill="#17bfaa" d="M3 12h15l3 1q2 .6 2 3H1v-2q0-2 2-2Z" />
      <path d="M21 15h1" stroke="#ffe468" />
      <g fill="#33465f" stroke="#c6d5de" strokeWidth="1.1">
        <circle cx="6" cy="18" r="2.6" />
        <circle cx="18" cy="18" r="2.6" />
      </g>
      <path fill="#ffb21c" d="M20 1q.5 3.5 4 4-3.5.5-4 4-.5-3.5-4-4 3.5-.5 4-4Z" />
    </>
  ),
  talk: (
    <>
      <rect x="8" y="2" width="8" height="13" rx="4" fill="#9961f3" />
      <path d="M10 6h1m-1 3h1" stroke="#f3e4ff" />
      <path d="M5 11a7 7 0 0 0 14 0m-7 7v4m-3 0h6" fill="none" stroke="#7860df" strokeWidth="2.2" />
      <path d="M2 5 4 7m18-2-2 2" stroke="#ffad20" strokeWidth="2.2" />
    </>
  ),
};

export function NewsIcon({ kind }: Pick<NewsItem, "kind">) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" strokeLinecap="round" aria-hidden="true">
      {artwork[kind]}
    </svg>
  );
}
