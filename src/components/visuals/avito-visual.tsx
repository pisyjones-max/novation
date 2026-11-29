import type { Pos } from "./parts";

function Ad({ style, btn, cls = "", img }: { style: Pos; btn: "blue" | "gray"; cls?: string; img: string }) {
  return (
    <div className={`vz-c ${cls}`} style={style}>
      <div className="vz-ph" style={{ height: img, marginBottom: ".8em" }} />
      <div className="vz-name" style={{ fontSize: ".95em" }}>Ваша услуга или товар</div>
      <div className="vz-sub" style={{ margin: ".25em 0 .8em" }}>Ваш город · сегодня</div>
      <span className={`vz-btn ${btn}`}>{btn === "blue" ? "Написать" : "Позвонить"}</span>
    </div>
  );
}

export function AvitoVisual() {
  return (
    <div className="vz" aria-hidden="true">
      <div className="vz-st">
        <Ad btn="blue" cls="main" img="6em" style={{ left: "1.2em", top: "1em", width: "14em", "--r": "-3deg", "--m-l": "4.5em", "--m-t": "5em" }} />
        <Ad btn="gray" cls="vz-x" img="3.6em" style={{ left: "12em", top: "9.6em", width: "11em", "--r": "3deg", "--d": "-2s" }} />
        <div className="vz-chip dark vz-x" style={{ left: "1.2em", top: "17.8em", maxWidth: "9.6em", whiteSpace: "normal", borderRadius: "1.1em", "--r": "-1.5deg", "--d": "-1s" } as Pos}>
          Здравствуйте! Ещё актуально?
        </div>
      </div>
    </div>
  );
}
