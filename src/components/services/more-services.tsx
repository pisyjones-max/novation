import type { ReactNode } from "react";
import { SectionHead } from "@/components/ui/section-head";
import { cn } from "@/lib/cn";
import { moreServices, type MoreService } from "@/lib/services";

const icons: Record<MoreService["icon"], ReactNode> = {
  box: (
    <>
      <path d="M21 8l-9-5-9 5 9 5 9-5z" />
      <path d="M3 8v8l9 5 9-5V8M12 13v8" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-4-4" />
    </>
  ),
  flow: (
    <>
      <rect x="3" y="3" width="6" height="6" rx="1.5" />
      <rect x="15" y="15" width="6" height="6" rx="1.5" />
      <path d="M9 6h6a3 3 0 013 3v6" />
    </>
  ),
};

export function MoreServices() {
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
          Выводим на маркетплейсы, наращиваем органический трафик и автоматизируем рутину.
        </SectionHead>
        <div className="more-grid">
          {moreServices.map((s, i) => (
            <article key={s.id} id={s.id} className={cn("more reveal", s.dark && "ink-t", i > 0 && `d${i}`)}>
              <div className="more-top">
                <span className="more-ico" aria-hidden="true">
                  <svg viewBox="0 0 24 24">{icons[s.icon]}</svg>
                </span>
                <span className="svc-n">{String(i + 6).padStart(2, "0")} / 08</span>
              </div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <ul>
                {s.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <div className="benefit">
                <b>Результат</b>
                {s.benefit}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
