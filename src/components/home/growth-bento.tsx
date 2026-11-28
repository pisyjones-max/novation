import { SectionHead } from "@/components/ui/section-head";

const Chips = ({ items }: { items: string[] }) => (
  <div className="chips">
    {items.map((c) => (
      <span key={c} className="chip">
        {c}
      </span>
    ))}
  </div>
);

const nodeIcon = { fill: "none", strokeWidth: 2, strokeLinecap: "round" as const };

export function GrowthBento() {
  return (
    <section className="section pt-0">
      <div className="wrap">
        <SectionHead
          eyebrow="Рост и масштаб"
          title={
            <>
              Больше каналов.
              <br />
              Меньше ручной работы
            </>
          }
        >
          Выводим на маркетплейсы, наращиваем органический трафик и автоматизируем рутину, чтобы команда занималась продажами.
        </SectionHead>
        <div className="bento">
          <article className="tile lime-t reveal">
            <span className="num">01</span>
            <div className="tile-ill" aria-hidden="true">
              <div className="mp-boxes">
                <span />
                <span />
                <span />
              </div>
            </div>
            <h3>Маркетплейсы</h3>
            <p>Выход и развитие на Ozon, Wildberries и Яндекс Маркете: карточки, контент, продвижение внутри площадок.</p>
            <Chips items={["Ozon", "Wildberries", "Яндекс Маркет"]} />
          </article>

          <article className="tile reveal d1">
            <span className="num">02</span>
            <div className="tile-ill" aria-hidden="true">
              <div className="seo-lines">
                <div>01</div>
                <div>02</div>
                <div>03</div>
              </div>
            </div>
            <h3>SEO</h3>
            <p>Техническая оптимизация, семантика и контент, чтобы сайт стабильно получал трафик из поиска без оплаты за клик.</p>
            <Chips items={["Аудит", "Семантика", "Контент"]} />
          </article>

          <article className="tile ink-t reveal d2">
            <span className="num">03</span>
            <div className="tile-ill" aria-hidden="true">
              <div className="auto-flow">
                <span className="auto-node">
                  <svg viewBox="0 0 24 24" {...nodeIcon}>
                    <path d="M4 6h16M4 12h10M4 18h7" />
                  </svg>
                </span>
                <span className="auto-line" />
                <span className="auto-node">
                  <svg viewBox="0 0 24 24" {...nodeIcon}>
                    <circle cx="12" cy="12" r="3" />
                    <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
                  </svg>
                </span>
                <span className="auto-line b" />
                <span className="auto-node">
                  <svg viewBox="0 0 24 24" {...nodeIcon}>
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
              </div>
            </div>
            <h3>Автоматизация</h3>
            <p>CRM, чат-боты, интеграции и сквозная аналитика: ни одна заявка не теряется, а отчёты собираются сами.</p>
            <Chips items={["CRM", "Чат-боты", "Интеграции"]} />
          </article>
        </div>
      </div>
    </section>
  );
}
