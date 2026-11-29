import { Check, type Pos } from "./parts";

const icons = [
  <path key="a" d="M5 3h10v14H5zM8 7h4M8 11h4" />,
  <path key="b" d="M3 4h14v12H3zM3 9h14M9 9v7" />,
  <path key="c" d="M10 3a5 5 0 015 5v3l1.5 3h-13L5 11V8a5 5 0 015-5zM8 16.5a2 2 0 004 0" />,
];
const nodes = [
  { t: "Заявка", s: "Новая форма", left: "1.2em", top: "2em", r: "-2.5deg" },
  { t: "CRM", s: "Карточка клиента", left: "12.8em", top: "9.4em", r: "2.5deg" },
  { t: "Telegram", s: "Уведомление", left: "1.2em", top: "16.8em", r: "-2deg" },
];

function Icon({ i }: { i: number }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="#3b2bff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {icons[i]}
    </svg>
  );
}

export function AutomationVisual() {
  const only: Pos = { left: "1.5em", top: "8.4em", width: "21em", "--r": "-2deg", "--m-l": "1.5em", "--m-t": "8.4em" };
  return (
    <div className="vz" aria-hidden="true">
      <div className="vz-st">
        <svg className="vz-wires vz-x" viewBox="0 0 240 240">
          <path className="base" d="M62 43C62 100 110 117 178 117" />
          <path className="run" d="M62 43C62 100 110 117 178 117" />
          <path className="base" d="M178 117C178 175 120 191 62 191" />
          <path className="run" d="M178 117C178 175 120 191 62 191" style={{ animationDelay: "-.5s" }} />
        </svg>
        {nodes.map((n, i) => (
          <div key={n.t} className="vz-c vz-node vz-x" style={{ left: n.left, top: n.top, "--r": n.r, "--d": `${-i * 1.6}s` } as Pos}>
            <b><Icon i={i} /></b>
            <div>
              <div className="vz-name" style={{ fontSize: ".95em" }}>{n.t}</div>
              <div className="vz-sub">{n.s}</div>
            </div>
          </div>
        ))}
        <div className="vz-chip vz-x" style={{ left: "13em", top: "19.6em", "--r": "2deg", "--d": "-1s" } as Pos}>
          <Check />
          Менеджер уведомлён
        </div>

        <div className="vz-c main vz-only-m" style={only}>
          <div className="vz-flow">
            <span className="vz-btn sig">Заявка</span>
            <s />
            <span className="vz-btn">CRM</span>
            <s />
            <span className="vz-btn gray">Telegram</span>
          </div>
        </div>
      </div>
    </div>
  );
}