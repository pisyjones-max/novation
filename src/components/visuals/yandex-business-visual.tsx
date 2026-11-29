import { Stars, type Pos } from "./parts";

export function YandexBusinessVisual() {
  const org: Pos = { left: "1.2em", top: "1.2em", width: "16em", "--r": "-3deg", "--m-l": "4em", "--m-t": "7em" };
  const map: Pos = { left: "5em", top: "12.8em", width: "17.5em", "--r": "2.5deg", "--d": "-2s", padding: ".6em" };
  return (
    <div className="vz" aria-hidden="true">
      <div className="vz-st">
        <div className="vz-c main" style={org}>
          <div style={{ display: "flex", gap: ".8em", alignItems: "center" }}>
            <div className="vz-ph" style={{ width: "2.8em", height: "2.8em", flex: "none", background: "linear-gradient(135deg, #ff8a65, #fc3f1d)" }} />
            <div>
              <div className="vz-name">Ваша компания</div>
              <Stars />
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: ".4em", margin: ".9em 0 .8em" }}>
            <svg viewBox="0 0 20 20" width="14" height="14" style={{ width: "1.1em", height: "1.1em", flex: "none" }}>
              <path d="M10 18s6-5.4 6-10a6 6 0 10-12 0c0 4.6 6 10 6 10z" fill="#fc3f1d" />
              <circle cx="10" cy="8" r="2.2" fill="#fff" />
            </svg>
            <span className="vz-sub">ул. Примерная, д. 1</span>
          </div>
          <span className="vz-btn">Маршрут</span>
        </div>

        <div className="vz-c vz-x" style={map}>
          <svg viewBox="0 0 280 120" style={{ display: "block", width: "100%", borderRadius: ".7em" }}>
            <rect width="280" height="120" fill="#eef1e6" />
            <rect x="170" y="10" width="90" height="46" rx="8" fill="#cfe9d0" />
            <path d="M-10 90C60 70 90 100 150 60S240 30 290 40" stroke="#fff" strokeWidth="14" fill="none" />
            <path d="M60 -10L90 130M190 130L220 -10" stroke="#fff" strokeWidth="8" fill="none" />
            <path d="M-10 25C50 35 80 15 140 22" stroke="#bfe0f7" strokeWidth="9" fill="none" />
            <ellipse cx="122" cy="84" rx="9" ry="3.5" fill="rgba(15,15,20,.18)" />
            <path d="M122 82s16-14 16-26a16 16 0 10-32 0c0 12 16 26 16 26z" fill="#fc3f1d" />
            <circle cx="122" cy="56" r="5.5" fill="#fff" />
          </svg>
        </div>

        <div className="vz-chip vz-x" style={{ right: ".6em", top: "9.8em", "--r": "3deg", "--d": "-1s" } as Pos}>
          <svg viewBox="0 0 20 20" fill="none" stroke="#3b2bff" strokeWidth="2" strokeLinejoin="round">
            <path d="M3 4h14v9H9l-4 3v-3H3z" />
          </svg>
          Новый отзыв
        </div>
      </div>
    </div>
  );
}
