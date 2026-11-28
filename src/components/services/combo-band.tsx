import { Fragment } from "react";
import { SectionHead } from "@/components/ui/section-head";
import { combos } from "@/lib/services";

export function ComboBand() {
  return (
    <section className="section pt-0">
      <div className="wrap">
        <SectionHead
          eyebrow="Комплексный подход"
          title={
            <>
              Каналы сильнее,
              <br />
              когда работают вместе
            </>
          }
        >
          Собираем направления в связки под вашу задачу — вместо разрозненных подрядчиков.
        </SectionHead>
        <div className="combo">
          {combos.map((c, i) => (
            <article key={c.title} className={`combo-item reveal${i ? ` d${i}` : ""}`}>
              <div className="combo-formula">
                {c.formula.map((f, k) => (
                  <Fragment key={f}>
                    {k > 0 && <em aria-hidden="true">+</em>}
                    <span>{f}</span>
                  </Fragment>
                ))}
              </div>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
