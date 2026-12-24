import { useEffect, useState } from "react";

/**
 * Returns true every year from December 1 through December 30 (inclusive).
 * Uses the provided date (defaults to current date in local time).
 */
export function isChristmasSeason(date: Date = new Date()): boolean {
  const month = date.getMonth(); // 0 = Jan ... 11 = Dec
  const day = date.getDate(); // 1..31
  return month === 11 && day >= 1 && day <= 30;
}

/**
 * Client-safe hook that determines if the Christmas theme is active
 * and syncs `holiday-christmas` class + `data-holiday="christmas"` on <html>.
 * Keeps SSR deterministic by resolving on mount and refreshing at midnight.
 */
export function useChristmasSeason(): boolean {
  // Always start false so initial client render matches SSR (zero hydration mismatch).
  const [active, setActive] = useState(false);

  useEffect(() => {
    const sync = () => {
      const next = isChristmasSeason();
      setActive(next);
      const root = document.documentElement;
      if (next) {
        root.classList.add("holiday-christmas");
        root.dataset["holiday"] = "christmas";
      } else {
        root.classList.remove("holiday-christmas");
        delete root.dataset["holiday"];
      }
    };

    sync();

    // Check again shortly after local midnight so Dec 1 / Dec 31 switches automatically.
    const now = new Date();
    const nextMidnight = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + 1,
      0,
      0,
      5,
    );
    const msUntilMidnight = Math.max(60_000, nextMidnight.getTime() - now.getTime());
    const timer = window.setTimeout(sync, msUntilMidnight);

    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  return active;
}
