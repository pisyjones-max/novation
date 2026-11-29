import { Stars, type Pos } from "./parts";

const rows = ["Характеристики", "Комплектация", "Описание"];

export function MarketplacesVisual() {
  const card: Pos = { left: "1.6em", top: "1.4em", width: "14.4em", "--r": "-3deg", "--m-l": "4.8em", "--m-t": "4.6em" };
  const info: Pos = { left: "13.6em", top: "12.6em", width: "9.4em", "--r": "3deg", "--d": "-2s", padding: ".8em" };
  return (
    <div className="vz" aria-hidden="true">
      <div className="vz-st">
        <div className="vz-c main" style={card}>
          <div className="vz-ph" style={{ height: "7.4em", marginBottom: ".8em", background: "linear-gradient(135deg, #ffd9ec, #d9d2ff)" }}>
            <div style={{ position: "absolute", left: "30%", top: "22%", width: "40%", height: "50%", borderRadius: ".7em", background: "#fff", boxShadow: "0 .5em 1em -.4em rgba(25,20,80,.4)" }} />
            <span className="vz-btn" style={{ position: "absolute", left: ".6em", top: ".6em", fontSize: ".6em", padding: ".4em .8em", background: "#fff", color: "var(--ink)" }}>{rows[0]}</span>
            <span className="vz-btn" style={{ position: "absolute", left: ".6em", bottom: ".6em", fontSize: ".6em", padding: ".4em .8em", background: "var(--signal)" }}>{rows[1]}</span>
          </div>
          <div className="vz-name" style={{ fontSize: ".95em", marginBottom: ".35em" }}>Ваш товар</div>
          <Stars />
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: ".8em", gap: ".6em" }}>
            <span className="vz-ln dk" style={{ width: "3.6em", height: ".9em" }} />
            <span className="vz-btn sig">Купить</span>
          </div>
        </div>

        <div className="vz-c vz-x" style={info}>
          <div className="vz-sub" style={{ fontWeight: 700, marginBottom: ".7em" }}>Инфографика</div>
          <div style={{ display: "grid", gap: ".6em" }}>
            {rows.map((r, i) => (
              <div key={r} style={{ display: "flex", alignItems: "center", gap: ".5em" }}>
                <i style={{ width: ".9em", height: ".9em", borderRadius: "50%", flex: "none", background: i === 0 ? "var(--lime)" : "#e7e5ee" }} />
                <span className="vz-ln" style={{ flex: 1 }} />
              </div>
            ))}
          </div>
        </div>

        <div className="vz-chip vz-x" style={{ right: ".8em", top: "2.4em", "--r": "3deg", "--d": "-1s" } as Pos}>
          <span className="vz-up">
            <svg viewBox="0 0 20 20" fill="none" stroke="#0f0f14" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 16V4M5 9l5-5 5 5" />
            </svg>
          </span>
          В топе
        </div>
      </div>
    </div>
  );
}