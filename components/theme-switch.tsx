"use client";

import { useSyncExternalStore } from "react";

type ThemeId = "light" | "dark";

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function notify() {
  for (const listener of listeners) listener();
}

function isTheme(value: string | null): value is ThemeId {
  return value === "light" || value === "dark";
}

function getSnapshot(): ThemeId {
  const current = document.documentElement.getAttribute("data-theme");
  return isTheme(current) ? current : "light";
}

function getServerSnapshot(): ThemeId {
  return "light";
}

export function ThemeSwitch() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const dark = theme === "dark";

  function choose(next: ThemeId) {
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* This view keeps the choice when storage is blocked. */
    }
    notify();
  }

  return (
    <button
      type="button"
      className="theme-toggle"
      role="switch"
      aria-checked={dark}
      aria-label="Dark theme"
      onClick={() => choose(dark ? "light" : "dark")}
    >
      <span className="theme-toggle-track" aria-hidden="true">
        <span className="theme-toggle-thumb" />
      </span>
      <span className="theme-toggle-name" />
    </button>
  );
}
