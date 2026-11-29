import type { Pos } from "./parts";

const heights = ["28%", "40%", "52%", "70%", "92%"];

export function AdsVisual() {
  const serp: Pos = { left: "1.2em", top: "1.4em", width: "16.5em", "--r": "-3deg", "--m-l": "3.75em", "--m-t": "6em" };
  const chart: Pos = { left: "12em", top: "12.8em", width: "10.8em", "--r": "3deg", "--d": "-2s" };
  return (
    <div className="vz" aria-hidden="true">
      <div className="vz-st">
        <div className="vz-c main" style={serp}>
          <div style={{ display: "flex", alignItems: "center", gap: ".6em", padding: ".6em .8em", borderRadius: "999px", background: "#f1eff6", marginBottom: ".9em" }}>
            <svg viewBox="0 0 20 20" fill="none" stroke="#0f0f14" strokeWidth="2" strokeLinecap="round" style={{ width: "1.1em", height: "1.1em", flex: "none" }}>
              <circle cx="8.5" cy="8.5" r="5.5" />
              <path d="M13 13l4 4" />
            </svg>
            <span className="vz-ln" style={{ flex: 1 }} />
          </div>
          <span style={{ display: "inline-block", fontSize: ".65em", fontWeight: 700, padding: ".2em .6em", borderRadius: ".5em", border: "1px solid var(--line)", color: "var(--ink-2)" }}>Реклама</span>
          <div className="vz-name" style={{ margin: ".35em 0 .5em", fontSize: ".95em", color: "var(--signal)" }}>Ваше объявление</div>
          <div style={{ display: "grid", gap: ".4em" }}>
            <div className="vz-ln" />
            <div className="vz-ln s" />
          </div>
          <div style={{ display: "grid", gap: ".4em", marginTop: "1.2em", opacity: 0.55 }}>
            <div className="vz-ln dk" style={{ width: "55%" }} />
            <div className="vz-ln m" />
          </div>
        </div>

        <div className="vz-c vz-x" style={chart}>
          <div className="vz-sub" style={{ fontWeight: 700, marginBottom: ".8em", display: "flex", alignItems: "center", gap: ".5em" }}>
            <span className="vz-up">
              <svg viewBox="0 0 20 20" fill="none" stroke="#0f0f14" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 16V4M5 9l5-5 5 5" />
              </svg>
            </span>
            Рост заявок
          </div>
          <div className="vz-bars">
            {heights.map((h) => (
              <i key={h} style={{ height: h }} />
            ))}
          </div>
        </div>

        <div className="vz-chip dark vz-x" style={{ left: "2em", top: "18.4em", "--r": "-2deg", "--d": "-1s" } as Pos}>
          <i style={{ width: ".7em", height: ".7em", background: "var(--lime)" }} />
          Новая заявка
        </div>
      </div>
    </div>
  );
}