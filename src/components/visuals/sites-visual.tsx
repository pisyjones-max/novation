import type { Pos } from "./parts";

export function SitesVisual() {
  const win: Pos = { left: "1em", top: "2.4em", width: "17.5em", "--r": "-3deg", padding: 0, overflow: "hidden", "--m-l": "3.2em", "--m-t": "5.5em" };
  const phone: Pos = { left: "16.2em", top: "6.6em", width: "7.4em", "--r": "3.5deg", "--d": "-2s", padding: ".6em", borderRadius: "1.5em", background: "var(--ink)" };
  return (
    <div className="vz" aria-hidden="true">
      <div className="vz-st">
        <div className="vz-c main" style={win}>
          <div style={{ display: "flex", gap: ".35em", alignItems: "center", padding: ".7em .9em", borderBottom: "1px solid var(--line)" }}>
            {[0, 1, 2].map((i) => (
              <i key={i} style={{ width: ".6em", height: ".6em", borderRadius: "50%", background: "#e7e5ee" }} />
            ))}
            <span className="vz-ln" style={{ flex: 1, marginLeft: ".6em", height: ".9em" }} />
          </div>
          <div style={{ padding: "1em", display: "grid", gap: ".6em" }}>
            <div className="vz-ln dk" style={{ width: "70%", height: "1em" }} />
            <div className="vz-ln" />
            <div className="vz-ln m" />
            <span className="vz-btn sig" style={{ width: "fit-content", margin: ".3em 0" }}>Оставить заявку</span>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: ".6em" }}>
              {[0, 1, 2].map((i) => (
                <div key={i} className="vz-ph" style={{ height: "3.6em", background: i === 1 ? "linear-gradient(135deg,#d6ff4a,#b8e62e)" : undefined }} />
              ))}
            </div>
          </div>
        </div>

        <div className="vz-c vz-x" style={phone}>
          <div style={{ background: "#fff", borderRadius: "1.05em", padding: ".8em .6em", height: "13.2em", display: "grid", alignContent: "start", gap: ".5em" }}>
            <div style={{ width: "2.4em", height: ".35em", background: "#e7e5ee", borderRadius: "1em", margin: "0 auto .3em" }} />
            <div className="vz-ln dk" style={{ width: "75%" }} />
            <div className="vz-ph" style={{ height: "4em" }} />
            <div className="vz-ln" />
            <div className="vz-ln s" />
            <span className="vz-btn sig" style={{ fontSize: ".65em", marginTop: ".3em" }}>Заявка</span>
          </div>
        </div>

        <div className="vz-chip vz-x" style={{ left: "2.4em", top: "17.6em", "--r": "-2deg", "--d": "-1s" } as Pos}>
          <svg viewBox="0 0 20 20" fill="none" stroke="#3b2bff" strokeWidth="2" strokeLinejoin="round">
            <rect x="2.5" y="3.5" width="10" height="8" rx="1.5" />
            <rect x="13" y="7" width="4.5" height="9" rx="1.2" />
          </svg>
          Адаптивная версия
        </div>
      </div>
    </div>
  );
}
