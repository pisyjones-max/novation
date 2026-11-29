import { SectionHead } from "@/components/ui/section-head";
import { ServiceArt } from "@/components/ui/service-art";
import { cn } from "@/lib/cn";
import { moreServices } from "@/lib/services";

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
                  <ServiceArt id={s.id} size={56} />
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
