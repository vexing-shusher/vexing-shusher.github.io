"use client";

import { useEffect } from "react";

const LINES = [
  "YDV-TERM 1.0",
  "MEM CHECK ........ OK",
  "LINK BANGKOK ...... OK",
  "STATUS OPEN ....... OK",
];

export function BootSequence() {
  useEffect(() => {
    const root = document.documentElement;
    if (root.getAttribute("data-boot") !== "1") return;

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      root.removeAttribute("data-boot");
      try {
        sessionStorage.setItem("boot-seen", "1");
      } catch {
        /* The overlay is already gone when storage throws. */
      }
    };

    const timer = window.setTimeout(finish, 2800);
    window.addEventListener("keydown", finish);
    window.addEventListener("pointerdown", finish);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", finish);
      window.removeEventListener("pointerdown", finish);
    };
  }, []);

  return (
    <div className="boot-overlay" aria-hidden="true">
      <div>
        {LINES.map((line) => (
          <p key={line} className="boot-line">
            {line}
          </p>
        ))}
        <p className="boot-line">
          press any key
          <span className="caret" />
        </p>
      </div>
    </div>
  );
}
