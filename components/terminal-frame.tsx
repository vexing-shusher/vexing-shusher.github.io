import type { ReactNode } from "react";

export function TerminalFrame({ children }: { children: ReactNode }) {
  return (
    <div className="stage">
      <div className="bezel">
        <span className="screw screw-tl" aria-hidden="true" />
        <span className="screw screw-tr" aria-hidden="true" />
        <span className="screw screw-bl" aria-hidden="true" />
        <span className="screw screw-br" aria-hidden="true" />
        <div className="scanlines" aria-hidden="true" />
        <div className="bezel-body">{children}</div>
      </div>
    </div>
  );
}
