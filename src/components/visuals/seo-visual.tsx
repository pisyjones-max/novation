import type { Pos } from "./parts";

const rows = [{ w: "62%" }, { w: "74%", hit: true }, { w: "55%" }];

export function SeoVisual() {
  const bar: Pos = { left: "1.4em", top: "1.4em", width: "19em", "--r": "-2.5deg", padding: ".7em .9em" };
  const list: Pos = { left: "3em", top: "6.2em", width: "19.8em", "--r": "2deg", "--d": "-2s", "--m-l": "2.1em", "--m-t": "5.6em", display: "grid", gap: ".5em", padding: ".8em" };
  return (
    <div className="vz" aria-hidden="true">
      <div className="vz-st">
        <div className="vz-c vz-x" style={bar}>
          <div style={{ display: "flex", alignItems: "center", gap: ".7em", padding: ".5em .8em", borderRadius: "999px", background: "#f1eff6" }}>
            <svg viewBox="0 0 20 20" fill="none" stroke="#0f0f14" strokeWidth="2" strokeLinecap="round" style={{ width: "1.1em", height: "1.1em", flex: "none" }}>
              <circle cx="8.5" cy="8.5" r="5.5" />
              <path d="M13 13l4 4" />
            </svg>
            <span style={{ fontSize: ".85em", fontWeight: 600, color: "var(--ink-2)" }}>Ваш запрос</span>
          </div>
        </div>

        <div className="vz-c main" style={list}>
          {rows.map((r, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: ".7em", padding: ".7em .8em", borderRadius: ".8em", background: r.hit ? "#e9fbf2" : "transparent", boxShadow: r.hit ? "inset 0 0 0 .12em #8fe3c0" : "none" }}>
              {r.hit && (
                <span className="vz-up" style={{ width: "1.8em", height: "1.8em" }}>
                  <svg viewBox="0 0 20 20" fill="none" stroke="#0f0f14" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ width: "1em", height: "1em" }}>
                    <path d="M10 16V4M5 9l5-5 5 5" />
                  </svg>
                </span>
              )}
              <div style={{ flex: 1, display: "grid", gap: ".4em" }}>
                <div className="vz-ln" style={{ width: "35%", height: ".5em" }} />
                <div className="vz-ln dk" style={{ width: r.w, background: r.hit ? "var(--signal)" : undefined }} />
                <div className="vz-ln m" />
              </div>
              {r.hit && <span className="vz-btn" style={{ fontSize: ".65em", padding: ".4em .8em" }}>Ваш сайт</span>}
            </div>
          ))}
        </div>

        <div className="vz-chip dark vz-x" style={{ left: "1.6em", top: "20.4em", "--r": "-2deg", "--d": "-1s" } as Pos}>
          <span className="vz-up" style={{ width: "1.2em", height: "1.2em" }}>
            <svg viewBox="0 0 20 20" fill="none" stroke="#0f0f14" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 16V4M5 9l5-5 5 5" />
            </svg>
          </span>
          Позиция растёт
        </div>
      </div>
    </div>
  );
}