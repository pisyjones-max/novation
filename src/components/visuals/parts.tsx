import type { CSSProperties } from "react";

export type Pos = CSSProperties & Record<`--${string}`, string>;

export function Stars() {
  return (
    <div className="vz-stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 20 20">
          <path d="M10 1.8l2.4 5.2 5.6.6-4.2 3.8 1.2 5.6L10 14.2 5 17l1.2-5.6L2 7.6 7.6 7z" fill="#ffb800" />
        </svg>
      ))}
    </div>
  );
}

export function Check() {
  return (
    <i>
      <svg viewBox="0 0 20 20" fill="none" stroke="#0f0f14" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 10.5l3.4 3.2L15 6.8" />
      </svg>
    </i>
  );
}
