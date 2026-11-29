import { Check, type Pos } from "./parts";

const tints = ["#dcd7ff,#b7e6ff", "#ffe0d4,#ffc2a8", "#d6ff4a,#b8e62e", "#ffe9a8,#ffd166"];

export function ShopsVisual() {
  const grid: Pos = { left: "1em", top: "2em", width: "14.8em", "--r": "-2.5deg", padding: ".7em", "--m-l": "4.6em", "--m-t": "5em" };
  const cart: Pos = { left: "17.2em", top: "4.2em", width: "5.8em", "--r": "3deg", "--d": "-2s", display: "grid", placeItems: "center", padding: "1.1em .6em" };
  return (
    <div className="vz" aria-hidden="true">
      <div className="vz-st">
        <div className="vz-c main" style={grid}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: ".6em" }}>
            {tints.map((t, i) => (
              <div key={i} style={{ background: "#faf9fc", borderRadius: ".8em", padding: ".5em" }}>
                <div className="vz-ph" style={{ height: "3.6em", background: `linear-gradient(135deg, ${t})`, marginBottom: ".5em" }} />
                <div className="vz-ln m" style={{ marginBottom: ".4em" }} />
                <div className="vz-ln s" style={{ marginBottom: ".6em" }} />
                <span className="vz-btn" style={{ fontSize: ".6em", padding: ".5em .9em" }}>В корзину</span>
              </div>
            ))}
          </div>
        </div>

        <div className="vz-c vz-x" style={cart}>
          <div style={{ position: "relative" }}>
            <svg viewBox="0 0 32 32" fill="none" stroke="#0f0f14" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ width: "3.2em", height: "3.2em", display: "block" }}>
              <path d="M3 5h4l3 14h14l3-10H8.5" />
              <circle cx="12" cy="25" r="1.8" />
              <circle cx="22" cy="25" r="1.8" />
            </svg>
            <span style={{ position: "absolute", top: "-.4em", right: "-.5em", width: "1.1em", height: "1.1em", borderRadius: "50%", background: "var(--coral)", border: ".2em solid #fff" }} />
          </div>
          <div className="vz-ln s" style={{ marginTop: ".7em", width: "3em" }} />
        </div>

        <div className="vz-chip vz-x" style={{ left: "7em", top: "19em", "--r": "-2deg", "--d": "-1s" } as Pos}>
          <Check />
          Заказ оформлен
        </div>
      </div>
    </div>
  );
}
