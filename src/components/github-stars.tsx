"use client";

import { useEffect, useState } from "react";
import { Star } from "lucide-react";

type Snapshot = { stars: number; date: string };
type Props = { repo: string; name: string; snapshot: Snapshot };

// Two public repository requests per refresh. Pause when the tab is hidden.
const refreshMs = 3 * 60_000;

export function GitHubStars({ repo, name, snapshot }: Props) {
  const [count, setCount] = useState(snapshot);
  useEffect(() => {
    const url = "https://api.github.com/repos" + new URL(repo).pathname;
    const key = "github-stars:" + repo;
    let timer: number | undefined;
    let request: AbortController | undefined;
    let nextUpdate = 0;

    try {
      const saved: Snapshot | null = JSON.parse(localStorage.getItem(key) || "null");
      if (
        saved &&
        Number.isSafeInteger(saved.stars) &&
        saved.stars >= 0 &&
        Date.parse(saved.date) >= Date.parse(snapshot.date)
      ) {
        setCount(saved);
      }
    } catch {
      // The static export also has a dated snapshot for offline visitors.
    }

    async function refresh() {
      if (document.hidden) return;
      window.clearTimeout(timer);
      const delay = nextUpdate - Date.now();
      if (delay > 0) {
        timer = window.setTimeout(refresh, delay);
        return;
      }

      nextUpdate = Date.now() + refreshMs;
      timer = window.setTimeout(refresh, refreshMs);
      const controller = new AbortController();
      request = controller;
      const timeout = window.setTimeout(() => controller.abort(), 10_000);
      try {
        const response = await fetch(url, {
          signal: controller.signal,
          credentials: "omit",
          referrerPolicy: "no-referrer",
        });
        if (!response.ok) {
          const reset = Number(response.headers.get("x-ratelimit-reset")) * 1000;
          if (response.status === 403 || response.status === 429) {
            nextUpdate = Math.max(nextUpdate, reset || 0);
          }
          return;
        }
        const { stargazers_count: stars } = await response.json();
        if (!Number.isSafeInteger(stars) || stars < 0 || controller.signal.aborted) return;
        const updated = { stars, date: new Date().toISOString() };
        setCount(updated);
        localStorage.setItem(key, JSON.stringify(updated));
      } catch {
        // Keep the last successful result if GitHub or browser storage is unavailable.
      } finally {
        window.clearTimeout(timeout);
      }
    }

    void refresh();
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearTimeout(timer);
      request?.abort();
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [repo, snapshot.date]);

  const label =
    name +
    " · " +
    count.stars.toLocaleString("en-US") +
    (count.stars === 1 ? " GitHub star" : " GitHub stars");
  const updated = count.date.slice(0, 10);
  return (
    <a
      className="github-stars"
      href={repo + "/stargazers"}
      aria-label={label}
      title={label + " · Checked " + updated}
    >
      <Star size={15} aria-hidden="true" />
      {count.stars.toLocaleString("en-US")}
    </a>
  );
}
